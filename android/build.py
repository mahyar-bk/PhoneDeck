"""Build the Android client using the Android SDK and a JDK. No Gradle required."""
import os
import pathlib
import subprocess
import zipfile

Path = pathlib.Path
os.chdir(Path(__file__).resolve().parent)
home = Path(os.environ["ANDROID_HOME"])
jdk = Path(os.environ["JAVA_HOME"]) / "bin"
tools = home / "build-tools/36.0.0"
platform = home / "platforms/android-36/android.jar"
out = Path("build")
classes = out / "classes"

for directory in (classes, out / "dex"):
    directory.mkdir(exist_ok=True, parents=True)

def run(*args):
    subprocess.run([str(x) for x in args], check=True)

run(jdk / "javac", "-encoding", "UTF-8", "-d", out / "test",
    "src/Endpoint.java", "tests/EndpointTest.java")
run(jdk / "java", "-cp", out / "test", "io.github.mahyarbk.phonedeck.EndpointTest")
run(tools / "aapt2", "compile", "--dir", "res", "-o", out / "res.zip")
run(tools / "aapt2", "link", "-I", platform, "--manifest", "AndroidManifest.xml",
    "--java", out / "gen", "-o", out / "raw.apk", out / "res.zip")
run(jdk / "javac", "-encoding", "UTF-8", "-g:none", "--release", "11",
    "-classpath", platform, "-d", classes, *Path("src").glob("*.java"),
    *(out / "gen").rglob("R.java"))
run(jdk / "java", "-cp", tools / "lib/d8.jar", "com.android.tools.r8.D8",
    "--release", "--min-api", "24", "--lib", platform, "--output", out / "dex",
    *classes.rglob("*.class"))
with zipfile.ZipFile(out / "raw.apk", "a", compression=zipfile.ZIP_DEFLATED) as archive:
    archive.write(out / "dex/classes.dex", "classes.dex")
run(tools / "zipalign", "-f", "4", out / "raw.apk", out / "unsigned.apk")
if "PHONEDECK_KEYSTORE" in os.environ:
    signer = [jdk / "java", "-jar", tools / "lib/apksigner.jar"]
    apk = out / "PhoneDeck-Android.apk"
    run(*signer, "sign", "--ks", os.environ["PHONEDECK_KEYSTORE"],
        "--ks-pass", "env:PHONEDECK_STORE_PASS", "--v4-signing-enabled", "false",
        "--out", apk, out / "unsigned.apk")
    run(*signer, "verify", "--verbose", "--print-certs", apk)
    print(apk, apk.stat().st_size, "bytes")
else:
    print("Unsigned APK built. See android/README.md for signing.")
