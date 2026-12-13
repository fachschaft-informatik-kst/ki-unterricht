"""Prepare two local ImageNet references from legally obtained synset folders.

No network access, no fake features, no automatic publication.
Flat synset folders are split deterministically; they do not establish
that the same individual/object appears eight times per group.
For a genuine specimen-based reference, supply reviewed group subfolders.
"""
import argparse
import hashlib
import io
import json
from pathlib import Path
import random
import tempfile

from PIL import Image, ImageOps

GROUPS = ("T1", "T2", "V1", "P1", "P2")
PAIRS = {
    "wildtiere": {"Leopard": "n02128385", "Jaguar": "n02128925"},
    "instrumente": {"Violine": "n04536866", "Bratsche": "n04536335"},
}
TERMS = "https://www.image-net.org/download.php"
EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}


def digest(data):
    return hashlib.sha256(data).hexdigest()


def images(folder):
    return sorted(p for p in folder.iterdir() if p.is_file() and p.suffix.lower() in EXTENSIONS)


def select(paths, count, seen):
    # A fixed order, independent of filesystem iteration.
    paths = list(paths)
    random.Random(11).shuffle(paths)
    result = []
    for path in paths:
        raw = path.read_bytes()
        try:
            with Image.open(io.BytesIO(raw)) as image:
                im = ImageOps.exif_transpose(image).convert("RGB")
                if min(im.size) < 64:
                    continue
                pixel_key = digest(im.resize((64, 64)).tobytes())
                out = io.BytesIO()
                im.save(out, "JPEG", quality=95)
        except (OSError, ValueError):
            continue
        raw_key = digest(raw)
        if raw_key in seen or pixel_key in seen:
            continue
        seen.update((raw_key, pixel_key))
        result.append((path, out.getvalue(), raw_key))
        if len(result) == count:
            return result
    raise ValueError(f"Only {len(result)} distinct usable images; {count} required.")


def prepare(source, target, grouped=False):
    if target.exists():
        raise FileExistsError(f"Output already exists: {target}")
    target.parent.mkdir(parents=True, exist_ok=True)
    seen = set()
    with tempfile.TemporaryDirectory(dir=target.parent) as temp:
        staging = Path(temp) / "reference"
        for name, classes in PAIRS.items():
            folder = staging / name
            records = []
            for label, synset in classes.items():
                root = source / synset
                if not root.is_dir():
                    raise FileNotFoundError(f"Missing ImageNet class: {root}")
                if grouped:
                    sets = {g: select(images(root / g), 8, seen) for g in GROUPS}
                else:
                    samples = select(images(root), 40, seen)
                    sets = {g: samples[i*8:(i+1)*8] for i, g in enumerate(GROUPS)}
                for group, samples in sets.items():
                    for i, (original, data, raw_hash) in enumerate(samples, 1):
                        relative = f"{label}/{group}/{synset}_{group}_{i:02d}.jpg"
                        dest = folder / relative
                        dest.parent.mkdir(parents=True, exist_ok=True)
                        dest.write_bytes(data)
                        records.append({
                            "path": relative, "label": label, "group": group,
                            "collection": f"{synset}/{group}",
                            "synset": synset, "image_id": original.stem,
                            "original": f"ImageNet {synset}/{original.name}; RGB JPEG conversion",
                            "original_sha256": raw_hash, "sha256": digest(data),
                            "url": TERMS,
                        })
            assert len(records) == 80
            manifest = {
                "author": "Original photographers; collected by ImageNet",
                "dataset": "ImageNet", "labels": list(classes),
                "license": "ImageNet access terms; individual image rights remain with holders",
                "licenseUrl": TERMS,
                "grouping": ("Manually reviewed specimen groups supplied by teacher" if grouped
                             else "Deterministic photo split; specimen identity unverified"),
                "records": records,
            }
            (folder / "quellen.json").write_text(
                json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
        staging.rename(target)
    print("160 local photos prepared: 40 per class, 8 per group.")


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--source", type=Path, required=True,
                   help="Local folder with the four ImageNet synset directories")
    p.add_argument("--output", type=Path, required=True,
                   help="New directory outside the repository")
    p.add_argument("--grouped", action="store_true",
                   help="Read reviewed T1/T2/V1/P1/P2 subfolders per synset")
    args = p.parse_args()
    prepare(args.source, args.output, args.grouped)
