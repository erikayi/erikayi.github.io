
import sys
import time
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen

BASE_URL = sys.argv[1].rstrip("/")
SITE_DIR = Path("_site")

IMAGE_EXTENSIONS = {
    ".jpg", ".jpeg", ".png", ".webp",
    ".gif", ".svg", ".avif"
}

VIDEO_EXTENSIONS = {
    ".mp4", ".webm", ".mov", ".m4v"
}

def verify_file(file_path, expected_type):
    relative_path = file_path.relative_to(SITE_DIR)
    url = f"{BASE_URL}/{quote(relative_path.as_posix())}"

    for attempt in range(5):
        try:
            request = Request(
                url,
                headers={"Range": "bytes=0-0"}
            )

            with urlopen(request, timeout=30) as response:
                content_type = response.headers.get_content_type()

                if response.status not in (200, 206):
                    raise RuntimeError("Unexpected HTTP status")

                if not content_type.startswith(expected_type):
                    raise RuntimeError(
                        f"Unexpected type: {content_type}"
                    )

                print(f"PASS: {relative_path}")
                return True

        except Exception as error:
            print(f"Attempt {attempt + 1}: {error}")

            if attempt < 4:
                time.sleep(10)

    print(f"FAIL: {relative_path}")
    return False


results = [
    verify_file(SITE_DIR / "index.html", "text/html")
]

for file in sorted(SITE_DIR.rglob("*")):

    if not file.is_file():
        continue

    extension = file.suffix.lower()

    if extension in IMAGE_EXTENSIONS:
        results.append(verify_file(file, "image/"))

    elif extension in VIDEO_EXTENSIONS:
        results.append(verify_file(file, "video/"))

print("\nDeployment Verification Summary")
print(f"Total: {len(results)}")
print(f"Passed: {sum(results)}")
print(f"Failed: {len(results) - sum(results)}")

if not all(results):
    sys.exit(1)

print("Deployment verification successful.")
