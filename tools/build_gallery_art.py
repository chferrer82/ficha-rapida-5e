"""Create web gallery variants from the original portraits with FFmpeg."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import shutil
import subprocess


def gallery_variants(source, destination):
    groups = (
        ("races/*.png", (("tiles", 384, 76),)),
        ("races-hd/*.webp", (("previews", 896, 82),)),
        ("subraces/*.webp", (("tiles", 640, 76), ("previews", 1080, 82))),
        ("classes/*/*.webp", (("tiles", 384, 76), ("previews", 896, 82))),
        ("subclasses/*/*/*.webp", (("tiles", 384, 76), ("previews", 896, 82))),
    )
    for pattern, renditions in groups:
        for image in sorted(source.glob(pattern)):
            path = image.relative_to(source).with_suffix(".webp")
            yield image, [(destination / folder / path, size, quality) for folder, size, quality in renditions]


def encode(ffmpeg, image, renditions):
    command = [
        ffmpeg, "-hide_banner", "-loglevel", "error", "-nostdin", "-y", "-threads", "1",
        "-i", str(image), "-filter_complex_threads", "1",
    ]
    filters = []
    if len(renditions) > 1:
        filters.append("[0:v]split=" + str(len(renditions)) + "".join(
            f"[in{i}]" for i in range(len(renditions))
        ))
    for i, (file, size, quality) in enumerate(renditions):
        file.parent.mkdir(parents=True, exist_ok=True)
        source = f"in{i}" if len(renditions) > 1 else "0:v"
        filters.append(
            f"[{source}]scale=w='min(iw,{size})':h='min(ih,{size})':"
            f"force_original_aspect_ratio=decrease:flags=lanczos[out{i}]"
        )
    command.extend(["-filter_complex", ";".join(filters)])
    for i, (file, _, quality) in enumerate(renditions):
        command.extend([
            "-map", f"[out{i}]", "-frames:v", "1", "-threads", "1",
            "-c:v", "libwebp", "-quality", str(quality), str(file),
        ])
    subprocess.run(command, check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("destination", type=Path)
    parser.add_argument("--workers", type=int, default=4)
    args = parser.parse_args()
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        parser.error("FFmpeg precisa estar disponível no PATH.")
    jobs = list(gallery_variants(args.source, args.destination))
    if not jobs:
        parser.error("Nenhum retrato encontrado.")
    with ThreadPoolExecutor(max_workers=args.workers) as workers:
        list(workers.map(lambda job: encode(ffmpeg, *job), jobs))
    print(f"{sum(len(renditions) for _, renditions in jobs)} imagens derivadas de {len(jobs)} originais.")


if __name__ == "__main__":
    main()
