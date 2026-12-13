"""Download a reproducible, attributed technical reference from Wikimedia Commons.

Category labels and file-name filters are provisional: inspect the contact
sheets before using the collection for a teaching demonstration. The five
groups are NOT verified physical specimens.
"""
import argparse
import hashlib
import html
import io
import json
import random
import re
import time
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

from PIL import Image, ImageOps, ImageDraw

API = "https://commons.wikimedia.org/w/api.php"
GROUPS = ("T1", "T2", "V1", "P1", "P2")
PAIRS = {
    "wildtiere": {
        "Leopard": ["Quality images of Panthera pardus", "Featured pictures of Panthera pardus",
                    "Panthera pardus pardus", "Panthera pardus (male)", "Panthera pardus"],
        "Jaguar": ["Quality images of Panthera onca", "Featured pictures of Panthera onca",
                   "Side views of jaguars", "Panthera onca"],
    },
    "instrumente": {
        "Violine": ["Violins", "Violins in the Department of Musical Instruments, Metropolitan Museum of Art"],
        "Bratsche": ["Viola (music)", "Violas in museums", "Baroque violas", "People with violas", "Stradivarius violas"],
    },
}
SKIP = re.compile(r"\b(map|diagram|drawing|illustration|logo|stamp|skeleton|skull|taxiderm|spectrogram|sheet music|poster|bulletin|flowers|painting|gamba|quartet|quintet|cropped|crop|case|bridge|peg|scroll|riccio|tuner|f hole|construction|position|bodleian|hybrid|melanistic|black panther)\b", re.I)
INSTRUMENT = {
    "Violine": re.compile(r"violin|violine|geige|viol[ií]|viool|violon|stradivari|fiddle", re.I),
    "Bratsche": re.compile(r"\bviola\b|bratsch|bracsa|\balto\b", re.I),
}
LICENSE = re.compile(r"^(CC BY(?:-SA)? [1-4]\.\d|CC0(?: 1\.0)?|Public domain)$", re.I)


def plain(value):
    return re.sub(r"\s+", " ", html.unescape(re.sub("<[^>]*>", " ", value))).strip()


def fetch(url, agent):
    for attempt in range(4):
        try:
            with urlopen(Request(url, headers={"User-Agent": agent}), timeout=35) as response:
                return response.read()
        except (HTTPError, URLError, TimeoutError) as error:
            if isinstance(error, HTTPError) and error.code not in (429, 500, 502, 503, 504):
                raise
            if attempt == 3:
                raise
            time.sleep(3 * (attempt + 1))


def query(agent, **params):
    return json.loads(fetch(API + "?" + urlencode({"action":"query", "format":"json",
                         "formatversion":2, "maxlag":5, **params}), agent))


def candidates(categories, agent):
    result = {}
    for category in categories:
        cont = {}
        for _ in range(5):
            response = query(agent, generator="categorymembers", gcmtitle="Category:"+category,
                             gcmtype="file", gcmlimit=50, prop="imageinfo",
                             iiprop="url|mime|size|extmetadata|sha1", iiurlwidth=640,
                             iiextmetadatafilter="Artist|LicenseShortName|LicenseUrl|ImageDescription|AttributionRequired",
                             **cont)
            if "error" in response:
                raise RuntimeError(response["error"])
            for page in response.get("query", {}).get("pages", []):
                if page.get("imageinfo"):
                    result[page["pageid"]] = (page, category)
            cont = response.get("continue")
            if not cont:
                break
            time.sleep(.2)
    return list(result.values())


def dhash(im):
    pixels = list(im.convert("L").resize((9, 8)).getdata())
    value = 0
    for y in range(8):
        for x in range(8):
            value = (value << 1) | int(pixels[y*9+x] > pixels[y*9+x+1])
    return value


def collect(label, cats, agent, seen):
    pool = candidates(cats, agent)
    pool.sort(key=lambda p: p[0]["title"])
    random.Random(11).shuffle(pool)
    selected = []
    for page, category in pool:
        info = page["imageinfo"][0]
        title = page["title"]
        if SKIP.search(title) or info.get("mime") != "image/jpeg":
            continue
        if min(info.get("width",0), info.get("height",0)) < 224:
            continue
        if label in INSTRUMENT and not INSTRUMENT[label].search(title):
            continue
        # Explicitly exclude mixed instrument labels in the reference.
        if label == "Violine" and INSTRUMENT["Bratsche"].search(title):
            continue
        if label == "Bratsche" and re.search(r"violin|violino|geige|violon|cello", title, re.I):
            continue
        meta = info.get("extmetadata", {})
        val = lambda k: plain(meta.get(k, {}).get("value", ""))
        author, license_name, license_url = val("Artist"), val("LicenseShortName"), val("LicenseUrl")
        if not author or not LICENSE.fullmatch(license_name):
            continue
        if not license_url and license_name.lower() == "public domain":
            license_url = "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain"
        if not license_url:
            continue
        if license_url.startswith("//"):
            license_url = "https:" + license_url
        if not license_url.startswith(("https://", "http://")):
            continue
        if info["sha1"] in seen["sha1"]:
            continue
        try:
            raw = fetch(info.get("thumburl") or info["url"], agent)
            with Image.open(io.BytesIO(raw)) as source:
                im = ImageOps.exif_transpose(source).convert("RGB")
                im.thumbnail((640,640))
                if min(im.size) < 96:
                    continue
                key = dhash(im)
                if any((key ^ other).bit_count() <= 4 for other in seen["dhash"]):
                    continue
                out = io.BytesIO()
                im.save(out, "JPEG", quality=92)
        except (OSError, ValueError, TimeoutError) as exc:
            print("Skip", title, str(exc), flush=True)
            continue
        seen["sha1"].add(info["sha1"])
        seen["dhash"].append(key)
        selected.append((out.getvalue(), {
            "label": label, "title": title, "pageid": page["pageid"],
            "author": author, "license": license_name, "licenseUrl": license_url,
            "url": info["descriptionurl"], "original_url": info["url"],
            "original_sha1": info["sha1"], "source_category": category,
            "original": title+"; verkleinert, als JPEG gespeichert",
            "description": val("ImageDescription"),
        }))
        print(label, len(selected), "/ 40", title, flush=True)
        if len(selected) == 40:
            return selected
        time.sleep(.3)
    raise RuntimeError(f"{label}: only {len(selected)} usable photos from {len(pool)} candidates; no fabricated replacements.")


def sheet(folder, label, records):
    canvas = Image.new("RGB", (8*160, 5*136), "white")
    draw = ImageDraw.Draw(canvas)
    for i, r in enumerate(records):
        x, y = (i%8)*160, (i//8)*136
        with Image.open(folder / r["path"]) as im:
            im.thumbnail((154,108))
            canvas.paste(im, (x+(160-im.width)//2, y))
        draw.text((x+4,y+110), f'{r["group"]} / {r["pageid"]}', fill="black")
    canvas.save(folder / (label+"-kontaktbogen.jpg"), quality=90)


def run(target, agent):
    if target.exists():
        raise FileExistsError(target)
    target.mkdir(parents=True)
    seen = {"sha1":set(), "dhash":[]}
    for name, classes in PAIRS.items():
        folder = target / name
        records = []
        for label, categories in classes.items():
            picked = collect(label, categories, agent, seen)
            # Keep similar author/file-series entries next to each other.
            # This does NOT guarantee disjoint individuals or photo sessions.
            picked.sort(key=lambda v: (v[1]["author"], v[1]["title"]))
            rows = []
            for i, (data, record) in enumerate(picked):
                group = GROUPS[i//8]
                rel = f'{label}/{group}/{i%8+1:02d}_{record["pageid"]}.jpg'
                dest = folder / rel
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_bytes(data)
                record.update(path=rel, group=group, collection=f"{label}/{group}",
                              sha256=hashlib.sha256(data).hexdigest())
                rows.append(record)
            records.extend(rows)
            sheet(folder, label, rows)
        assert len(records) == 80
        (folder / "quellen.json").write_text(json.dumps({
            "dataset":"Wikimedia Commons", "labels":list(classes),
            "grouping":"Automatische Bildgruppen; Exemplaridentität nicht geprüft",
            "records":records,
        }, ensure_ascii=False, indent=2), encoding="utf-8")
        print("PASS", name, len(records), flush=True)


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--output", type=Path, required=True)
    p.add_argument("--user-agent", default="KI-Unterricht-Referenz/1.0 (https://github.com/fachschaft-informatik-kst/ki-unterricht)")
    args = p.parse_args()
    run(args.output, args.user_agent)
