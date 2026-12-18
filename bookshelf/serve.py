"""Run the bookshelf on localhost and import public Aladin book images."""
import base64
import json
import re
from functools import lru_cache
from html import unescape
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import URLError
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent
ADDRESS = "127.0.0.1"
PORT = 4178
ALADIN = "https://www.aladin.co.kr"
HEADERS = {"User-Agent": "Mozilla/5.0"}


def read_aladin(url, *, referrer=None, download=False):
    headers = dict(HEADERS)
    if referrer:
        headers["Referer"] = referrer
    request = Request(url, data=b"" if download else None, headers=headers)
    with urlopen(request, timeout=8) as response:
        host = urlsplit(response.url).hostname or ""
        if host != "aladin.co.kr" and not host.endswith(".aladin.co.kr"):
            raise ValueError("Unexpected source")
        return response.read(2_500_000), response.headers.get_content_type()


def names(value):
    items = value if isinstance(value, list) else [value]
    return ", ".join(item["name"] for item in items if isinstance(item, dict) and item.get("name"))


def plain_text(markup):
    return " ".join(unescape(re.sub(r"<[^>]+>", "", markup)).split())


@lru_cache(maxsize=64)
def search_books(title):
    query = urlencode({"SearchTarget": "Book", "KeyWord": title})
    document = read_aladin(f"{ALADIN}/search/wsearchresult.aspx?{query}")[0].decode("utf-8", errors="replace")
    sections = re.split(r'<div\s+class="ss_book_box"\s+itemid="(\d+)"[^>]*>', document, flags=re.I)
    books = []
    seen = set()
    for number, section in zip(sections[1::2], sections[2::2]):
        name = re.search(r'<a\b[^>]*\bclass="bo3"[^>]*>(.*?)</a>', section, re.I | re.S)
        if not name or number in seen:
            continue
        seen.add(number)
        edition = re.search(r"AuthorSearch=.*?</li>", section[name.end():], re.I | re.S)
        cover = re.search(r'<img\b[^>]*\bsrc="(https://image\.aladin\.co\.kr/[^\"]+)"[^>]*class="front_cover', section, re.I)
        books.append({
            "id": number,
            "title": plain_text(name[1]),
            "edition": plain_text('<a href="' + edition[0]) if edition else "",
            "cover": unescape(cover[1]) if cover else "",
        })
        if len(books) >= 8:
            break
    if not books and "Search3_Result" not in document and "검색결과" not in document:
        raise ValueError("Search results unavailable")
    return books


@lru_cache(maxsize=64)
def book_info(number):
    product = f"{ALADIN}/shop/wproduct.aspx?ItemId={number}"
    page = read_aladin(product)[0].decode("utf-8", errors="replace")
    for raw in re.findall(r'<script type="application/ld\+json">\s*(.*?)\s*</script>', page, re.S):
        try:
            record = json.loads(raw)
        except ValueError:
            continue
        if isinstance(record, dict) and record.get("@type") == "Book":
            break
    else:
        raise ValueError("Book metadata unavailable")

    editions = record.get("workExample")
    edition = editions[0] if isinstance(editions, list) and editions else {}
    pages = re.search(r"<li>\s*([\d,]+)\s*쪽\s*</li>", page)
    spine = ""
    try:
        data, mime = read_aladin(
            f"{ALADIN}/shop/book/wbookspine_down.aspx?itemid={number}",
            referrer=product,
            download=True,
        )
        if mime in {"image/jpeg", "image/png", "image/webp"} and 0 < len(data) < 500_000:
            spine = f"data:{mime};base64," + base64.b64encode(data).decode("ascii")
    except (URLError, ValueError, TimeoutError):
        pass

    cover = record.get("image")
    return {
        "title": record.get("name", ""),
        "author": names(record.get("author")),
        "publisher": names(record.get("publisher")),
        "pub": edition.get("datePublished", "") if isinstance(edition, dict) else "",
        "pages": int(pages[1].replace(",", "")) if pages else 0,
        "cover": cover if isinstance(cover, str) and cover.startswith("https://image.aladin.co.kr/") else "",
        "spine": spine,
        "aladin": product,
    }


class BookshelfHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        url = urlsplit(self.path)
        if url.path not in {"/api/book", "/api/search"}:
            if url.path in {"/", "/index.html", "/styles.css", "/catalog.js", "/app.js"} or re.fullmatch(
                r"/assets/[a-z0-9-]+\.(?:webp|woff2)", url.path
            ):
                return super().do_GET()
            return self.send_error(404)

        if self.headers.get("Host") != f"{ADDRESS}:{PORT}" or self.headers.get("Sec-Fetch-Site") == "cross-site":
            return self.send_error(403)
        params = parse_qs(url.query)
        try:
            if url.path == "/api/search":
                title = params.get("title", [""])[0].strip()
                if not 1 <= len(title) <= 100:
                    return self.send_error(400)
                result = search_books(title)
            else:
                number = params.get("item", [""])[0]
                if not re.fullmatch(r"[1-9]\d{0,10}", number):
                    return self.send_error(400)
                result = book_info(number)
            body = json.dumps(result, ensure_ascii=False).encode("utf-8")
        except (URLError, ValueError, TimeoutError):
            return self.send_error(502)
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    with ThreadingHTTPServer((ADDRESS, PORT), BookshelfHandler) as server:
        print(f"책장 미리보기 http://{ADDRESS}:{PORT}/", flush=True)
        server.serve_forever()
