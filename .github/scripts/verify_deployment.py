
import sys
import time
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen

BASE_URL = sys.argv[1].rstrip("/")
SITE_DIR = Path("_site")

EXTENSIONS = {
    ".jpg", ".jpeg", ".png", ".webp",
    ".gif", ".svg", ".avif",
    ".mp4", ".webm", ".mov", ".m4v"
}

def verify_file(file):
    relative = file.relative_to(SITE_DIR)
    url = f"{BASE_URL}/{quote(relative.as_posix())}"

    for attempt in range(5):
        try:
            request = Request(
                url,
                headers={"Range": "bytes=0-0"}
            )

            with urlopen(request, timeout=30) as response:
                if response.status in (200, 206):
                    content_type = response.headers.get_content_type()

                    if file.suffix.lower() == ".html":
                        valid = content_type == "text/html"
                    else:
                        valid = content_type.startswith(
                            ("image/", "video/")
                        )

                    if valid:
                        print(f"PASS: {relative}")
                        return True

                    raise RuntimeError(
                        f"Invalid content type: {content_type}"
                    )

        except Exception as error:
            print(f"Attempt {attempt + 1}: {error}")

        if attempt < 4:
            time.sleep(10)

    print(f"FAIL: {relative}")
    return False


files = [SITE_DIR / "index.html"]

files.extend(
    file for file in SITE_DIR.rglob("*")
    if file.is_file()
    and file.suffix.lower() in EXTENSIONS
)

results = [verify_file(file) for file in files]

print("\nDeployment Verification")
print(f"Total: {len(results)}")
print(f"Passed: {sum(results)}")
print(f"Failed: {len(results) - sum(results)}")

sys.exit(0 if all(results) else 1)
