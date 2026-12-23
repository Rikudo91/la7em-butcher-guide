#!/usr/bin/env bash
set -euo pipefail

PROJ="/home/antigravity/la7em-android"
WEB="/home/antigravity/la7em-app"
SDK="/opt/android-sdk"
BT="$SDK/build-tools/35.0.0"
PLATFORM="$SDK/platforms/android-35/android.jar"
BUILD="$PROJ/build"

rm -rf "$BUILD" "$PROJ/assets/www"
mkdir -p "$BUILD/res_flat" "$BUILD/gen" "$BUILD/classes" "$BUILD/dex" "$PROJ/assets/www"

# 1. Generate crisp multi-density PNG launcher icons (mdpi -> xxxhdpi)
python3 - <<'PYEOF'
import os
from PIL import Image, ImageDraw, ImageFont

proj = '/home/antigravity/la7em-android'
# Render at 512x512 then downsample cleanly with LANCZOS for razor-sharp antialiasing
S = 512
img = Image.new('RGBA', (S, S), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

# Deep cedar crimson rounded square background
draw.rounded_rectangle([12, 12, S-12, S-12], radius=112, fill=(122, 28, 28, 255))
# Warm champagne inner border
draw.rounded_rectangle([32, 32, S-32, S-32], radius=92, outline=(229, 200, 158, 110), width=6)

# Crisp warm ivory cow silhouette polygon
cow = [
    (112, 198), (94, 196), (78, 210), (74, 228), (88, 240), (110, 236),
    (132, 246), (138, 280), (138, 328), (160, 328), (168, 276),
    (222, 282), (308, 280), (344, 274), (354, 328), (378, 328), (376, 266),
    (398, 248), (412, 218), (408, 184), (384, 162), (334, 154),
    (264, 154), (192, 162), (144, 174)
]
draw.polygon(cow, fill=(250, 245, 238, 255))
# Tail
draw.line([(402, 198), (424, 214), (428, 258)], fill=(250, 245, 238, 255), width=12)
# Subtle butcher-cut accent divider lines on silhouette
draw.line([(186, 164), (178, 276)], fill=(122, 28, 28, 190), width=5)
draw.line([(256, 156), (252, 280)], fill=(122, 28, 28, 190), width=5)
draw.line([(332, 156), (324, 276)], fill=(122, 28, 28, 190), width=5)
draw.line([(182, 232), (330, 224)], fill=(122, 28, 28, 190), width=5)

# Clean "LA7EM" label at bottom
font = None
for fp in [
    '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
    '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
]:
    if os.path.exists(fp):
        font = ImageFont.truetype(fp, 64)
        break
if font is None:
    font = ImageFont.load_default()

text = 'LA7EM'
bbox = draw.textbbox((0, 0), text, font=font)
tw = bbox[2] - bbox[0]
draw.text(((S - tw) / 2, 366), text, fill=(243, 222, 192, 255), font=font)

densities = {
    'mipmap-mdpi': 48,
    'mipmap-hdpi': 72,
    'mipmap-xhdpi': 96,
    'mipmap-xxhdpi': 144,
    'mipmap-xxxhdpi': 192,
}
for folder, px in densities.items():
    dpath = os.path.join(proj, 'res', folder)
    os.makedirs(dpath, exist_ok=True)
    resized = img.resize((px, px), Image.Resampling.LANCZOS)
    resized.save(os.path.join(dpath, 'ic_launcher.png'), 'PNG')
print('Generated mipmap launcher icons!')
PYEOF

# 2. Copy web app assets (excluding standalone single-file html)
cp "$WEB/index.html" "$WEB/styles.css" "$WEB/data.js" "$WEB/cow-svg.js" "$WEB/app.js" "$WEB/manifest.json" "$WEB/icon.svg" "$PROJ/assets/www/"
cp -r "$WEB/images" "$PROJ/assets/www/"

# 3. Compile Android resources with aapt2
"$BT/aapt2" compile --dir "$PROJ/res" -o "$BUILD/res_flat/res.zip"

# 4. Link resources + assets into base APK and generate R.java
"$BT/aapt2" link \
  -I "$PLATFORM" \
  --manifest "$PROJ/AndroidManifest.xml" \
  -A "$PROJ/assets" \
  --java "$BUILD/gen" \
  --min-sdk-version 24 \
  --target-sdk-version 35 \
  -o "$BUILD/app-unaligned.apk" \
  "$BUILD/res_flat/res.zip"

# 5. Compile Java sources
javac --release 11 \
  -classpath "$PLATFORM" \
  -d "$BUILD/classes" \
  "$BUILD/gen/com/la7em/butcherguide/R.java" \
  "$PROJ/src/com/la7em/butcherguide/MainActivity.java"

# 6. Convert JVM bytecode to Android DEX with d8
"$BT/d8" --release --min-api 24 \
  --lib "$PLATFORM" \
  --output "$BUILD/dex" \
  $(find "$BUILD/classes" -name "*.class")

# 7. Inject classes.dex into the APK archive
(cd "$BUILD/dex" && zip -q -u "$BUILD/app-unaligned.apk" classes.dex)

# 8. Zipalign for fast Android mmap loading
"$BT/zipalign" -p -f 4 "$BUILD/app-unaligned.apk" "$BUILD/app-aligned.apk"

# 9. Generate signing keystore if not present and sign APK (v1 + v2 + v3)
KEYSTORE="$PROJ/la7em-release.jks"
if [ ! -f "$KEYSTORE" ]; then
  keytool -genkeypair -v \
    -keystore "$KEYSTORE" \
    -storetype PKCS12 \
    -alias la7em \
    -keyalg RSA -keysize 2048 -validity 9125 \
    -storepass la7em2026 -keypass la7em2026 \
    -dname "CN=La7em Butcher Guide, OU=Kitchen, O=La7em, L=Beirut, C=LB"
fi

"$BT/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-key-alias la7em \
  --ks-pass pass:la7em2026 \
  --key-pass pass:la7em2026 \
  --out "$PROJ/La7em.apk" \
  "$BUILD/app-aligned.apk"

echo "=== VERIFYING SIGNATURE ==="
"$BT/apksigner" verify --verbose "$PROJ/La7em.apk"
echo "=== APK BADGING ==="
"$BT/aapt2" dump badging "$PROJ/La7em.apk" | head -n 15
ls -lh "$PROJ/La7em.apk"
