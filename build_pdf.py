#!/usr/bin/env python3
"""Build the working paper PDF from Markdown with a clean text layer."""

from pathlib import Path
import subprocess
import tempfile

from markdown_it import MarkdownIt

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "policy_brief_draft.md"
OUTPUT = ROOT / "policy_brief_draft.pdf"

CSS = """
@page {
  size: A4;
  margin: 18mm 16mm 18mm 16mm;
}
body {
  font-family: "Liberation Serif", "Times New Roman", serif;
  font-size: 10.8pt;
  line-height: 1.42;
  color: #1a202c;
}
h1 {
  font-family: "Liberation Sans", "Helvetica", sans-serif;
  font-size: 21pt;
  line-height: 1.18;
  margin: 0 0 6mm 0;
  color: #16324f;
}
h2 {
  font-family: "Liberation Serif", "Times New Roman", serif;
  font-size: 15.5pt;
  margin: 9mm 0 3mm 0;
  color: #16324f;
  page-break-after: avoid;
}
h3 {
  font-family: "Liberation Serif", "Times New Roman", serif;
  font-size: 12.6pt;
  margin: 6mm 0 2mm 0;
  color: #24425f;
  page-break-after: avoid;
}
hr.title-rule {
  border: 0;
  border-top: 3px solid #c05621;
  margin: 5mm 0 7mm 0;
}
h4 {
  font-size: 11pt;
  margin: 4mm 0 1.5mm 0;
  color: #334e68;
  page-break-after: avoid;
}
p {
  margin: 0 0 2.8mm 0;
}
ul, ol {
  margin: 0 0 3mm 0;
  padding-left: 6mm;
}
li {
  margin-bottom: 1.2mm;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin: 3mm 0 5mm 0;
  font-size: 8.6pt;
  page-break-inside: auto;
}
thead {
  display: table-header-group;
}
tr {
  page-break-inside: avoid;
}
th {
  background: #e6eef5;
  font-weight: bold;
  text-align: left;
}
th, td {
  border: 1px solid #9fb3c8;
  padding: 2.2mm 2mm;
  vertical-align: top;
  word-wrap: break-word;
  overflow-wrap: break-word;
}
blockquote {
  margin: 3mm 0;
  padding: 2mm 4mm;
  border-left: 3px solid #627d98;
  background: #f5f7fa;
}
code {
  font-family: "DejaVu Sans Mono", monospace;
  font-size: 9pt;
  background: #f0f4f8;
  padding: 0.5mm 1mm;
}
img {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 4mm auto 6mm auto;
  page-break-inside: avoid;
}
hr {
  border: 0;
  border-top: 1px solid #d9e2ec;
  margin: 6mm 0;
}
a {
  color: #1f5f99;
  text-decoration: none;
}
.small {
  font-size: 8.5pt;
  color: #52606d;
}
"""


def main() -> None:
    text = SOURCE.read_text(encoding="utf-8")
    md = MarkdownIt("commonmark", {"html": True, "linkify": True}).enable("table").enable("strikethrough")
    body = md.render(text)
    body = body.replace('src="figures/', f'src="{(ROOT / "figures").as_uri()}/')
    body = body.replace("<hr />", '<hr class="title-rule" />', 1)
    html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moving Greater Male'</title>
<style>{CSS}</style>
</head>
<body>
{body}
</body>
</html>"""

    with tempfile.TemporaryDirectory() as tmp:
        html_path = Path(tmp) / "document.html"
        html_path.write_text(html, encoding="utf-8")
        subprocess.run(
            [
                "wkhtmltopdf",
                "--quiet",
                "--enable-local-file-access",
                "--title",
                "Moving Greater Male' — Public Brief v1.6",
                "--footer-center",
                "[page] / [topage]",
                "--footer-right",
                "Working paper v1.6",
                "--footer-font-size",
                "8",
                "--page-size",
                "A4",
                "--margin-top",
                "18mm",
                "--margin-bottom",
                "18mm",
                "--margin-left",
                "16mm",
                "--margin-right",
                "16mm",
                "--encoding",
                "utf-8",
                "--print-media-type",
                str(html_path),
                str(OUTPUT),
            ],
            check=True,
            cwd=ROOT,
        )
    print(f"Wrote {OUTPUT}")


if __name__ == "__main__":
    main()
