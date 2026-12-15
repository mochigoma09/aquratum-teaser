/**
 * Google Drive の「v2_確定マスター」フォルダ（および配下の「量産サンプル」）から
 * 画像を一括リサイズ・WebP変換して src/assets/images/v2/ に出力するスクリプト（完全0円運用）。
 *
 * 使い方（Python Pillow 利用時）:
 *   node scripts/optimize-images.mjs /path/to/確定マスター
 */
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const srcDir = process.argv[2]
if (!srcDir || !existsSync(srcDir)) {
  console.log('Usage: node scripts/optimize-images.mjs <path-to-v2_確定マスター>')
  console.log('Note: Pre-optimized WebP assets (1.3MB total) are already bundled in src/assets/images/v2/.')
  process.exit(0)
}

const outDir = resolve(process.cwd(), 'src/assets/images/v2')
const pyCode = `
import sys
from pathlib import Path
from PIL import Image

src_dir = Path(sys.argv[1])
dst_dir = Path(sys.argv[2])
dst_dir.mkdir(parents=True, exist_ok=True)

MAPPING = {
    "00_aquratum_集合KV_v2.jpg": ("hero-kv.webp", 1920, 78),
    "01_澄川しずく_アー写v2.jpg": ("shizuku.webp", 1000, 78),
    "01_澄川しずく_ライブ.jpg": ("shizuku-live.webp", 1000, 76),
    "01_澄川しずく_私服.jpg": ("shizuku-offshot.webp", 1000, 72),
    "02_白瀬なぎ_アー写v2.jpg": ("nagi.webp", 1000, 78),
    "02_白瀬なぎ_ライブ.jpg": ("nagi-live.webp", 1000, 76),
    "02_白瀬なぎ_私服.jpg": ("nagi-offshot.webp", 1000, 72),
    "03_藤森ふみ_アー写v2.jpg": ("fumi.webp", 1000, 78),
    "03_藤森ふみ_ライブ.jpg": ("fumi-live.webp", 1000, 76),
    "03_藤森ふみ_私服.jpg": ("fumi-offshot.webp", 1000, 72),
    "04_砂川せな_アー写v2.jpg": ("sena.webp", 1000, 78),
    "04_砂川せな_ライブ.jpg": ("sena-live.webp", 1000, 76),
    "04_砂川せな_私服.jpg": ("sena-offshot.webp", 1000, 69),
    "05_浅見れい_アー写v2.jpg": ("rei.webp", 1000, 78),
    "05_浅見れい_ライブ.jpg": ("rei-live.webp", 1000, 76),
    "05_浅見れい_私服.jpg": ("rei-offshot.webp", 1000, 69),
}

files = {p.name: p for p in src_dir.rglob("*") if p.is_file()}
for src_name, (out_name, max_w, q) in MAPPING.items():
    if src_name not in files:
        print(f"SKIP: {src_name}")
        continue
    im = Image.open(files[src_name]).convert("RGB")
    if im.width > max_w:
        nh = int(im.height * (max_w / im.width))
        im = im.resize((max_w, nh), Image.Resampling.LANCZOS)
    out_p = dst_dir / out_name
    im.save(out_p, "WEBP", quality=q, method=6)
    print(f"OK: {out_name} ({out_p.stat().st_size // 1024} KB)")
`

execFileSync('python3', ['-c', pyCode, resolve(srcDir), outDir], { stdio: 'inherit' })
