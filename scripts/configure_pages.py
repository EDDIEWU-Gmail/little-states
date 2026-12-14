"""Insert deployment-specific metadata into a temporary Pages checkout."""
from html import escape
import json
import os
from pathlib import Path
from urllib.parse import urlparse

def configure(dist, url, repo):
    url = url.rstrip("/") + "/"
    for link in (url, repo):
        if urlparse(link).scheme != 'https' or not urlparse(link).netloc:
            raise ValueError('Expected an HTTPS deployment URL')
    index = dist / "index.html"
    html = index.read_text(encoding="utf-8")
    if '<!-- deployment-metadata -->' not in html:
        raise ValueError('Expected the original homepage')
    metadata = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Little States",
        "url": url,
        "image": url + "social.png",
        "inLanguage": ["zh-CN", "en"],
        "mainEntity": {"@type": "ItemList", "numberOfItems": len(json.loads((dist / 'catalog.json').read_bytes())['states'])},
    }
    safe = escape(url)
    tags = f'''<link rel="canonical" href="{safe}">
  <meta property="og:url" content="{safe}">
  <meta name="twitter:image" content="{safe}social.png">
  <script type="application/ld+json">{json.dumps(metadata).replace("<", "&lt;")}</script>'''
    html = html.replace('<!-- deployment-metadata -->', tags)
    html = html.replace('content="social.png"', f'content="{safe}social.png"')
    html = html.replace('<!-- repository-link -->', f'<a class="text-link" href="{escape(repo)}">GitHub ↗</a>')
    index.write_text(html, encoding="utf-8")
    (dist / 'sitemap.xml').write_text(
        f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{safe}</loc></url></urlset>\n',
        encoding='utf-8')


if __name__ == "__main__":
    configure(Path("dist"), os.environ["PAGE_URL"], os.environ["REPO_URL"])
