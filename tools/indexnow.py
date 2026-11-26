"""Tell IndexNow search engines (Bing, Yandex, Seznam, Naver...) that pages changed.

Run after a production deploy. With no arguments it submits every URL in the live
sitemap; pass URLs to submit only those:

    python tools/indexnow.py
    python tools/indexnow.py https://mustakeem.pages.dev/guides/new-page

The key file <KEY>.txt sits in the repo root and is copied to dist/ by tools/build.py.
Never delete it while IndexNow is in use: engines fetch it to verify submissions.
A 200 or 202 response means the submission was accepted.
"""
import json
import re
import sys
import urllib.request

HOST = "mustakeem.pages.dev"
KEY = "4aab5af7ef6a54d1191f66a99329fd7c"
ENDPOINT = "https://api.indexnow.org/indexnow"


def sitemap_urls():
    # Cloudflare answers 403 to Python's default "Python-urllib" user agent, so name the client.
    request = urllib.request.Request(f"https://{HOST}/sitemap.xml", headers={"User-Agent": "indexnow-submit/1.0"})
    with urllib.request.urlopen(request) as response:
        return re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", response.read().decode("utf-8"))


def main():
    urls = sys.argv[1:] or sitemap_urls()
    body = json.dumps({
        "host": HOST,
        "key": KEY,
        "keyLocation": f"https://{HOST}/{KEY}.txt",
        "urlList": urls,
    }).encode("utf-8")
    request = urllib.request.Request(
        ENDPOINT, data=body, method="POST",
        headers={"Content-Type": "application/json; charset=utf-8"},
    )
    with urllib.request.urlopen(request) as response:
        print(f"IndexNow: HTTP {response.status} for {len(urls)} URLs")


if __name__ == "__main__":
    main()
