"""Run from repo root. Compare tracked blobs to the original static inventory."""
from collections import defaultdict
from pathlib import Path
import subprocess

old = {}
for line in Path("docs/ASSET_INVENTORY.md").read_text().split("## 相同 SHA")[0].splitlines():
    if line.startswith("assets/"):
        path, size, *_ = line.split("\t")
        old[path] = int(size)
groups = defaultdict(list)
current = {}
for entry in subprocess.check_output(["git", "ls-tree", "-rlz", "HEAD"]).split(b"\0"):
    if not entry:
        continue
    meta, raw = entry.split(b"\t", 1)
    path = raw.decode()
    _, _, sha, size = meta.decode().split()
    groups[sha].append(path)
    if path.startswith("assets/"):
        current[path] = int(size)
print("assets", len(current), sum(current.values()), "bytes")
print("duplicate groups", sum(len(g)>1 for g in groups.values()))
copies = [[p for p in g if p in current] for g in groups.values()]
print("assets duplicate groups", sum(len(g)>1 for g in copies),
      "extra bytes", sum(current[p] for g in copies for p in g[1:]))
for label, paths in [
    ("added", current.keys()-old.keys()),
    ("absent", old.keys()-current.keys()),
    ("resized", {p for p in old.keys() & current.keys() if old[p]!=current[p]})
]:
    print(label, len(paths))
    for p in sorted(paths):
        print(" ", p)
