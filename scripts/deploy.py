#!/usr/bin/env python3
"""Deploy the static export (out/) to the FTP server, with no downtime.

Credentials come from .env (git-ignored, never commit it):
    FTP_PROTOCOL=ftps   # ftps (explicit TLS) or ftp
    FTP_HOST=...
    FTP_PORT=21
    FTP_USER=...
    FTP_PASS=...
    FTP_DIR=/path/the/site/is/served/from

How it deploys (the live site stays up the whole time):
  1. New build assets (_next/static/...) are uploaded next to the old ones.
     Their names contain a content hash, so a name already on the server
     means the same content: those are skipped. Other files (images...)
     whose size matches the server's copy are skipped too.
  2. Every other file is uploaded under a temporary name, then renamed over
     the live file, so a visitor gets the old or the new version, never a
     half-written one. Pages (.html/.txt) go last, once their assets exist.
  3. Files left over from the previous build are deleted at the end.

Other projects may share the server, so this script only ever touches what
this site itself produces: the top-level entries of out/ (e.g. _next/,
index.html, program/). Anything else in FTP_DIR is left alone.

Usage:
    python scripts/deploy.py --list [PATH]   # read-only: list a remote folder
    python scripts/deploy.py --dry-run       # show what would change
    python scripts/deploy.py                 # deploy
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

    def __init__(self, env: dict[str, str], attempts: int = 8):
        self.env = env
        # The first connection gets the same patience as the later ones
        for attempt in range(1, attempts + 1):
            try:
                self.ftp = connect(env)
                return
            except (OSError, EOFError, ftplib.error_temp, ftplib.error_reply) as exc:
                if attempt == attempts:
                    raise
                wait = min(5 * attempt, 30)
                print(f"  could not connect ({exc.__class__.__name__}); retrying in {wait}s…", flush=True)
                time.sleep(wait)

    def run(self, fn, attempts: int = 8):
        for attempt in range(1, attempts + 1):
            try:
                return fn(self.ftp)
            except (OSError, EOFError, ftplib.error_temp, ftplib.error_reply) as exc:
                if attempt == attempts:
                    raise
                # Back off more each time: a busy server needs a moment (up to ~2.5 min in total)
                wait = min(5 * attempt, 30)
                print(f"  connection dropped ({exc.__class__.__name__}); retrying in {wait}s…", flush=True)
                time.sleep(wait)
                try:
                    self.ftp.close()
                except Exception:
                    pass
                try:
                    self.ftp = connect(self.env)
                except (OSError, EOFError, ftplib.error_temp, ftplib.error_reply):
                    if attempt == attempts - 1:
                        raise
                    # Couldn't reconnect yet: the next attempt will try again

    def close(self) -> None:
        try:
            self.ftp.quit()
        except Exception:
            self.ftp.close()


# Content-hashed build assets: the same name always means the same content
HASHED = "_next/static/"


def sized_entries(ftp: ftplib.FTP, path: str) -> list[tuple[str, bool, int | None]]:
    """(name, is_dir, size) for each entry; size is None if the server won't say."""
    here = ftp.pwd()
    ftp.cwd(path)
    try:
        try:
            return [
                (name, facts.get("type") == "dir", int(facts["size"]) if "size" in facts else None)
                for name, facts in ftp.mlsd("", facts=["type", "size"])
                if facts.get("type") in ("dir", "file")
            ]
        except ftplib.error_perm:
            return [(name, d, None) for name, d in entries(ftp, path)]
    finally:
        ftp.cwd(here)


def walk_remote(conn: Conn, root: str, names: set[str]) -> tuple[dict[str, int | None], set[str]]:
    """Files (with sizes) and folders, relative to root, under the given top-level names."""
    files: dict[str, int | None] = {}
    dirs: set[str] = set()
    top = {name: (d, size) for name, d, size in conn.run(lambda f: sized_entries(f, root))}
    stack = [(name, *top[name]) for name in names if name in top]
    while stack:
        rel, directory, size = stack.pop()
        if not directory:
            files[rel] = size
            continue
        dirs.add(rel)
        for name, sub_dir, sub_size in conn.run(lambda f, p=f"{root}/{rel}": sized_entries(f, p)):
            stack.append((f"{rel}/{name}", sub_dir, sub_size))
    return files, dirs


def walk_local(out: Path) -> tuple[list[str], set[str]]:
    files = sorted(p.relative_to(out).as_posix() for p in out.rglob("*") if p.is_file())
    dirs = {p.relative_to(out).as_posix() for p in out.rglob("*") if p.is_dir()}
    return files, dirs


def exists(ftp: ftplib.FTP, path: str) -> bool:
    try:
        ftp.size(path)
        return True
    except ftplib.error_perm:
        return False


def put(conn: Conn, local: Path, target: str) -> None:
    def store(f: ftplib.FTP) -> None:
        with local.open("rb") as fh:
            f.storbinary(f"STOR {target}", fh)

    conn.run(store)


def swap_in(conn: Conn, local: Path, target: str) -> None:
    """Upload under a temporary name, then rename it over the live file."""
    folder, name = target.rsplit("/", 1)
    tmp = f"{folder}/.{name}.deploying"
    put(conn, local, tmp)

    def rename(f: ftplib.FTP) -> None:
        try:
            f.rename(tmp, target)
            return
        except ftplib.error_perm:
            pass
        # A retry after a dropped reply: the rename already happened
        if not exists(f, tmp):
            return
        # This server won't rename over an existing file: replace it instead
        try:
            f.delete(target)
        except ftplib.error_perm:
            pass
        f.rename(tmp, target)

    conn.run(rename)


def make_dirs(conn: Conn, root: str, local_dirs: set[str], remote_dirs: set[str]) -> None:
    for rel in sorted(local_dirs - remote_dirs, key=lambda p: p.count("/")):

        def mkdir(f: ftplib.FTP, path: str = f"{root}/{rel}") -> None:
            try:
                f.mkd(path)
            except ftplib.error_perm:
                pass  # already exists

        conn.run(mkdir)


def remove_stale(conn: Conn, root: str, files: list[str], dirs: list[str]) -> None:
    for rel in files:
        try:
            conn.run(lambda f, p=f"{root}/{rel}": f.delete(p))
        except ftplib.error_perm:
            pass  # already gone
    # Deepest folders first, so each is empty when removed
    for rel in sorted(dirs, key=lambda p: p.count("/"), reverse=True):
        try:
            conn.run(lambda f, p=f"{root}/{rel}": f.rmd(p))
        except ftplib.error_perm:
            pass  # not empty (something else in it) or already gone


def progress(done: int, total: int, label: str) -> None:
    if done % 25 == 0 or done == total:
        print(f"  {label} {done}/{total}", flush=True)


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

        root = env.get("FTP_DIR", "").rstrip("/")
        if not root:
            sys.exit("Set FTP_DIR in .env first.")

        out = Path(args.out)
        if not (out / "index.html").exists():
            sys.exit(f"{out} has no index.html. Run the build first.")

        ours = {p.name for p in out.iterdir()}
        others = sorted(n for n, _ in conn.run(lambda f: entries(f, root)) if n not in ours)

        print("Reading what is on the server…", flush=True)
        remote_files, remote_dirs = walk_remote(conn, root, ours)
        local_files, local_dirs = walk_local(out)

        def is_page(rel: str) -> bool:
            return rel.endswith((".html", ".txt"))

        def same_size(rel: str) -> bool:
            return remote_files.get(rel) == (out / rel).stat().st_size

        new_assets = [p for p in local_files if p.startswith(HASHED) and p not in remote_files]
        # Hashed assets already there are identical; other files (images...)
        # with the same size are taken as unchanged. Pages are always replaced.
        unchanged = [
            p
            for p in local_files
            if (p.startswith(HASHED) and p in remote_files)
            or (not p.startswith(HASHED) and not is_page(p) and same_size(p))
        ]
        skip = set(unchanged)
        # Pages last, so they only go live once everything they load is there
        swaps = sorted(
            (p for p in local_files if not p.startswith(HASHED) and p not in skip),
            key=lambda p: (is_page(p), p),
        )
        stale_files = sorted(set(remote_files) - set(local_files))
        stale_dirs = sorted(remote_dirs - local_dirs)

        print(f"\nRemote folder: {root}")
        print(f"New build assets to upload:  {len(new_assets)}")
        print(f"Unchanged files (skipped):   {len(unchanged)}")
        print(f"Files to replace in place:   {len(swaps)}")
        print(f"Old files to delete after:   {len(stale_files)} (+{len(stale_dirs)} empty folders)")
        print("Never touched:", ", ".join(others) or "nothing")

        if args.dry_run:
            for rel in stale_files[:15]:
                print(f"  would delete {rel}")
            if len(stale_files) > 15:
                print(f"  … and {len(stale_files) - 15} more")
            print("\nDry run: nothing changed.")
            return

        make_dirs(conn, root, local_dirs, remote_dirs)

        for i, rel in enumerate(new_assets, 1):
            put(conn, out / rel, f"{root}/{rel}")
            progress(i, len(new_assets), "new assets")

        for i, rel in enumerate(swaps, 1):
            swap_in(conn, out / rel, f"{root}/{rel}")
            progress(i, len(swaps), "replaced")

        print("New version is live. Removing old files…", flush=True)
        remove_stale(conn, root, stale_files, stale_dirs)
        print(f"Done: {len(new_assets)} new, {len(swaps)} replaced, {len(stale_files)} old files removed.")
    finally:
        conn.close()


if __name__ == "__main__":
    main()
