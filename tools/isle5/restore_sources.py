"""Restore the original island PNGs from a local Git object store, without network access."""
from pathlib import Path
import hashlib
import subprocess
import sys
import tempfile

HERE = Path(__file__).resolve().parent
TREE = "79a6e7927bc851f15b9344e3066f0dd7c4fca07f"


def restore(repo):
    target = HERE / "src"
    if target.exists() or target.is_symlink():
        raise SystemExit(f"Refusing to overwrite {target}")

    def git(*args):
        return subprocess.check_output(["git", "-C", str(repo), *args])

    try:
        entries = git("ls-tree", "--full-tree", "-z", TREE).rstrip(b"\0").split(b"\0")
    except subprocess.CalledProcessError:
        raise SystemExit("Clone babypets-dev branch archive/phase2-d33c630, then run "
                         "python tools/isle5/restore_sources.py /path/to/babypets-dev")
    with tempfile.TemporaryDirectory(dir=HERE) as tmp:
        stage = Path(tmp) / "src"
        stage.mkdir()
        for entry in entries:
            meta, name = entry.split(b"\t", 1)
            mode, kind, sha = meta.split()
            if mode != b"100644" or kind != b"blob" or not name.endswith(b".png") or b"/" in name:
                raise ValueError(entry)
            data = git("cat-file", "blob", sha.decode())
            header = f"blob {len(data)}\0".encode()
            if hashlib.sha1(header + data).hexdigest().encode() != sha:
                raise ValueError(name)
            (stage / name.decode()).write_bytes(data)
        stage.rename(target)
    print(f"Restored {len(entries)} island sources to {target}")


def ensure_sources():
    if not (HERE / "src").exists():
        restore(HERE)


if __name__ == "__main__":
    restore(sys.argv[1] if len(sys.argv) > 1 else HERE)
