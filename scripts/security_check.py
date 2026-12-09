from html.parser import HTMLParser
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
errors = []

class AuditParser(HTMLParser):
    def __init__(self, file):
        super().__init__(convert_charrefs=True)
        self.file = file
        self.inline_script = False
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "script":
            src = attrs.get("src", "")
            if not src:
                errors.append(f"{self.file}: inline script is not allowed")
            elif not (src.startswith("/") or "://" not in src):
                if not (ROOT / src.split("?", 1)[0].split("#", 1)[0]).is_file():
                    errors.append(f"{self.file}: missing script file {src}")
        for key, value in attrs.items():
            if value and value.strip().lower().startswith("javascript:"):
                errors.append(f"{self.file}: javascript: URL found in {tag}[{key}]")
            if key in ("href", "src") and value and "://" not in value and not value.startswith(("#", "mailto:", "tel:", "data:")):
                target = value.split("?", 1)[0].split("#", 1)[0]
                if target and not (ROOT / self.file.parent / target).resolve().exists():
                    errors.append(f"{self.file}: missing local target {value}")

for html in sorted(ROOT.glob("*.html")):
    parser = AuditParser(html.relative_to(ROOT))
    parser.feed(html.read_text(encoding="utf-8"))
    parser.close()

if errors:
    print("\n".join(errors))
    sys.exit(1)
print("PATHEEL static security checks passed: local references resolve; no inline scripts or javascript: URLs.")
