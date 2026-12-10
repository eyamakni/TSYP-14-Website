#!/usr/bin/env python3
"""Deploy the static export (out/) to the FTP server.

Credentials come from .env (git-ignored, never commit it):
    FTP_PROTOCOL=ftps   # ftps (explicit TLS) or ftp
    FTP_HOST=...
    FTP_PORT=21
    FTP_USER=...
    FTP_PASS=...
    FTP_DIR=/path/the/site/is/served/from

Other projects may share the server, so this script only ever deletes what
this site itself produces: the top-level entries of out/ (e.g. _next/,
index.html, program/). Anything else in FTP_DIR is left untouched.

Usage:
    python scripts/deploy.py --list [PATH]   # read-only: list a remote folder
    python scripts/deploy.py --dry-run       # show what would be deleted/uploaded
    python scripts/deploy.py                 # clear this site's files, then upload
Options:
    --out DIR   folder to upload (default: out)
"""

from __future__ import annotations

import argparse
import ftplib
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENV_FILE = ROOT / ".env"


def load_env(path: Path) -> dict[str, str]:
    if not path.exists():
        sys.exit(f"Missing {path.name}. See the header of this script.")
    env: dict[str, str] = {}
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        env[key.strip()] = value.strip()
    return env


def connect(env: dict[str, str]) -> ftplib.FTP:
    protocol = env.get("FTP_PROTOCOL", "ftps").lower()
    host = env["FTP_HOST"]
    port = int(env.get("FTP_PORT") or 21)

    if protocol == "ftps":
        ftp: ftplib.FTP = ftplib.FTP_TLS(timeout=60)
    elif protocol == "ftp":
        ftp = ftplib.FTP(timeout=60)
    else:
        sys.exit("FTP_PROTOCOL must be 'ftps' or 'ftp'.")

    ftp.encoding = "utf-8"
    ftp.connect(host, port)
    ftp.login(env["FTP_USER"], env["FTP_PASS"])
    if isinstance(ftp, ftplib.FTP_TLS):
        ftp.prot_p()  # encrypt file transfers too, not just the login
    ftp.set_pasv(True)
    return ftp


def entries(ftp: ftplib.FTP, path: str) -> list[tuple[str, bool]]:
    """(name, is_dir) for each entry in a remote folder.

    Lists from inside the folder: this server refuses MLSD/NLST with a path.
    """
    here = ftp.pwd()
    ftp.cwd(path)
    try:
        try:
            return [
                (name, facts.get("type") == "dir")
                for name, facts in ftp.mlsd("", facts=["type"])
                if facts.get("type") in ("dir", "file")
            ]
        except ftplib.error_perm:
            # Server without MLSD: fall back to NLST + a CWD probe per entry.
            names = [n.rstrip("/").rsplit("/", 1)[-1] for n in ftp.nlst()]
            return [(n, is_dir(ftp, n)) for n in names if n not in (".", "..")]
    finally:
        ftp.cwd(here)


def is_dir(ftp: ftplib.FTP, path: str) -> bool:
    here = ftp.pwd()
    try:
        ftp.cwd(path)
        return True
    except ftplib.error_perm:
        return False
    finally:
        ftp.cwd(here)


class Conn:
    """FTP connection that reconnects and retries when the server drops it."""

    def __init__(self, env: dict[str, str]):
        self.env = env
        self.ftp = connect(env)

    def run(self, fn, attempts: int = 6):
        for attempt in range(1, attempts + 1):
            try:
                return fn(self.ftp)
            except (OSError, EOFError, ftplib.error_temp, ftplib.error_reply) as exc:
                if attempt == attempts:
                    raise
                wait = 2 * attempt
                print(f"  connection dropped ({exc.__class__.__name__}); retrying in {wait}s…", flush=True)
                time.sleep(wait)
                try:
                    self.ftp.close()
                except Exception:
                    pass
                self.ftp = connect(self.env)

    def close(self) -> None:
        try:
            self.ftp.quit()
        except Exception:
            self.ftp.close()


def remove_tree(conn: Conn, path: str, directory: bool) -> int:
    """Delete a remote file or folder (recursively). Returns files deleted.

    Safe to re-run: anything already gone is skipped.
    """
    if not directory:
        try:
            conn.run(lambda f: f.delete(path))
        except ftplib.error_perm:
            pass  # already deleted
        return 1
    try:
        children = conn.run(lambda f: entries(f, path))
    except ftplib.error_perm:
        return 0  # folder already gone
    count = 0
    for name, sub_is_dir in children:
        count += remove_tree(conn, f"{path}/{name}", sub_is_dir)
    try:
        conn.run(lambda f: f.rmd(path))
    except ftplib.error_perm:
        pass
    return count


def upload_tree(conn: Conn, local: Path, remote: str, count: int = 0) -> int:
    for item in sorted(local.iterdir()):
        target = f"{remote}/{item.name}"
        if item.is_dir():
            def mkdir(f, target=target):
                try:
                    f.mkd(target)
                except ftplib.error_perm:
                    pass  # already exists
            conn.run(mkdir)
            count = upload_tree(conn, item, target, count)
        else:
            def store(f, item=item, target=target):
                with item.open("rb") as fh:
                    f.storbinary(f"STOR {target}", fh)
            conn.run(store)
            count += 1
            if count % 25 == 0:
                print(f"  uploaded {count} files…", flush=True)
    return count


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--list", nargs="?", const="", metavar="PATH")
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--out", default=str(ROOT / "out"))
    args = parser.parse_args()

    env = load_env(ENV_FILE)
    conn = Conn(env)
    print(f"Connected to {env['FTP_HOST']} ({env.get('FTP_PROTOCOL', 'ftps')}).")

    try:
        if args.list is not None:
            path = args.list or conn.run(lambda f: f.pwd())
            print(f"Contents of {path}:")
            for name, d in sorted(conn.run(lambda f: entries(f, path))):
                print(f"  {'[dir] ' if d else '      '}{name}")
            return

        remote_dir = env.get("FTP_DIR", "").rstrip("/")
        if not remote_dir:
            sys.exit("Set FTP_DIR in .env first.")

        out = Path(args.out)
        if not (out / "index.html").exists():
            sys.exit(f"{out} has no index.html. Run the build first.")

        ours = {p.name for p in out.iterdir()}
        remote = dict(conn.run(lambda f: entries(f, remote_dir)))
        to_delete = sorted(n for n in remote if n in ours)
        others = sorted(n for n in remote if n not in ours)

        print(f"\nRemote folder: {remote_dir}")
        print("Will delete (this site's files):", ", ".join(to_delete) or "nothing")
        print("Will NOT touch:", ", ".join(others) or "nothing")
        print(f"Will upload: {sum(1 for p in out.rglob('*') if p.is_file())} files from {out}")

        if args.dry_run:
            print("\nDry run: nothing changed.")
            return

        deleted = 0
        for name in to_delete:
            deleted += remove_tree(conn, f"{remote_dir}/{name}", remote[name])
        print(f"\nDeleted {deleted} old files.")

        uploaded = upload_tree(conn, out, remote_dir)
        print(f"Uploaded {uploaded} files. Done.")
    finally:
        conn.close()


if __name__ == "__main__":
    main()
