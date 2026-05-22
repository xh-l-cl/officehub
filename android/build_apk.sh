#!/bin/bash
set -e

# Paths
SDK="/c/Android"
BUILD_TOOLS="$SDK/build-tools/34.0.0"
PLATFORM="$SDK/platforms/android-34/android.jar"
PROJECT="/c/Users/chaim/Desktop/next-fullstack-app/android"
APP="$PROJECT/app"
SRC="$APP/src/main"
RES="$SRC/res"
JAVA_SRC="$SRC/java"
BUILD="$PROJECT/build"
GEN="$BUILD/gen"
CLASSES="$BUILD/classes"
DEX="$BUILD/dex"

rm -rf "$BUILD"
mkdir -p "$GEN" "$CLASSES" "$DEX"

# Step 1: Compile resources with aapt2
echo "=== Step 1: Compiling resources ==="
"$BUILD_TOOLS/aapt2.exe" compile \
  --dir "$RES" \
  -o "$BUILD/res.zip"

# Step 2: Link resources and generate R.java
echo "=== Step 2: Linking resources ==="
"$BUILD_TOOLS/aapt2.exe" link \
  --manifest "$SRC/AndroidManifest.xml" \
  --java "$GEN" \
  -I "$PLATFORM" \
  -o "$BUILD/base.apk" \
  "$BUILD/res.zip" \
  --auto-add-overlay

# Remove the unlinked APK (we'll create a proper one later)
rm -f "$BUILD/base.apk"

# Step 3: Compile Java sources
echo "=== Step 3: Compiling Java ==="
find "$JAVA_SRC" "$GEN" -name "*.java" > "$BUILD/sources.txt"
javac \
  -d "$CLASSES" \
  -classpath "$PLATFORM" \
  -source 17 -target 17 \
  "@$BUILD/sources.txt"

# Step 4: Convert to DEX
echo "=== Step 4: Converting to DEX ==="
"$BUILD_TOOLS/d8.bat" \
  --lib "$PLATFORM" \
  --output "$DEX" \
  --classpath "$CLASSES" \
  "$CLASSES"/*.class

# Find the classes.dex file in the output
DEX_FILE=$(find "$DEX" -name "classes*.dex" -o -name "classes*.jar" | head -1)
if [ -z "$DEX_FILE" ]; then
  DEX_FILE="$DEX/classes.dex"
fi

# Step 5: Package APK
echo "=== Step 5: Packaging APK ==="
"$BUILD_TOOLS/aapt2.exe" link \
  --manifest "$SRC/AndroidManifest.xml" \
  -I "$PLATFORM" \
  -o "$BUILD/unsigned.apk" \
  "$BUILD/res.zip" \
  "$DEX_FILE" \
  --auto-add-overlay

# Step 6: Create debug keystore if not exists
KEYSTORE="$HOME/.android/debug.keystore"
if [ ! -f "$KEYSTORE" ]; then
  echo "=== Creating debug keystore ==="
  mkdir -p "$HOME/.android"
  keytool -genkey -v \
    -keystore "$KEYSTORE" \
    -storepass android \
    -alias androiddebugkey \
    -keypass android \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -dname "CN=Android Debug,O=Android,C=US" \
    -noprompt
fi

# Step 7: Align and sign APK
echo "=== Step 7: Signing APK ==="
"$BUILD_TOOLS/apksigner.bat" sign \
  --ks "$KEYSTORE" \
  --ks-pass pass:android \
  --ks-key-alias androiddebugkey \
  --key-pass pass:android \
  --out "$PROJECT/office-manage-1.1.apk" \
  "$BUILD/unsigned.apk"

echo "=== Done! APK at: $PROJECT/office-manage-1.1.apk ==="
ls -la "$PROJECT/office-manage-1.1.apk"
