"""Write project data from data/projects.json into portfolio.html as plain HTML.

The page's JavaScript renders the same data on load; this copy is what search
engines and link previews see without running JavaScript. Run it after editing
data/projects.json (or after exporting from edit.html):

    python tools/prerender.py
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "projects.json"
PAGE = ROOT / "portfolio.html"
HOME = ROOT / "index.html"


def esc(value):
    return html.escape(str(value or ""), quote=True)


def drive_id(url):
    match = re.search(r"drive\.google\.com/file/d/([^/?#]+)", url or "") or re.search(r"[?&]id=([^&#]+)", url or "")
    return match.group(1) if match else ""


def media(project):
    demo = (project.get("videos") or [""])[0]
    poster = project.get("poster") or (project.get("images") or [""])[0]
    if not poster and drive_id(demo):
        poster = "https://drive.google.com/thumbnail?id=" + drive_id(demo) + "&sz=w1280"
    if not poster:
        return "<div class='featured-media-empty'><p>Demo coming soon</p></div>"
    image = (
        f"<img class='featured-poster' src='{esc(poster)}' alt='{esc(project['title'])} screenshot' "
        "loading='lazy' decoding='async' referrerpolicy='no-referrer' "
        "onerror=\"this.closest('.featured-media').classList.add('is-missing')\">"
    )
    if not demo:
        return image
    return (
        f"<button type='button' class='featured-play' data-play-video='{esc(demo)}' "
        f"data-video-title='{esc(project['title'])}'>{image}"
        "<span class='featured-play-badge'><span aria-hidden='true'>▶</span> Watch demo</span></button>"
    )


def tech_row(project):
    return "<p class='tech-row'>" + "".join(f"<span>{esc(t)}</span>" for t in project.get("technologies", [])[:4]) + "</p>"


def featured(data):
    picked = sorted((p for p in data["projects"] if p.get("featured")), key=lambda p: p.get("featuredOrder") or 99)[:3]
    out = []
    for p in picked:
        demo = (p.get("videos") or [""])[0]
        out.append(
            "<article class='featured-card'>"
            f"<div class='featured-media'>{media(p)}</div>"
            "<div class='featured-body'>"
            f"<p class='featured-kicker'>{esc(p.get('type') or 'Project')}</p>"
            f"<h3>{esc(p['title'])}</h3>"
            + (f"<p class='featured-highlight'>{esc(p['highlight'])}</p>" if p.get("highlight") else "")
            + f"<p class='featured-desc'>{esc(p['description'])}</p>"
            + tech_row(p)
            + "<div class='project-actions'>"
            f"<a class='btn btn-secondary' href='project?slug={esc(p['slug'])}'>Project details</a>"
            + (f"<a class='btn btn-ghost' href='{esc(demo)}' data-play-video='{esc(demo)}' "
               f"data-video-title='{esc(p['title'])}'>Watch demo</a>" if demo else "")
            + "</div></div></article>"
        )
    return "\n".join(out)


def projects(data):
    out = []
    for p in data["projects"]:
        if p.get("listed") is False:
            continue
        tags = ["Type: " + (p.get("type") or "Game")] + p.get("tags", [])
        details = (
            f"<a class='btn btn-secondary' href='project?slug={esc(p['slug'])}'>Details</a>"
            if p.get("projectDetails") else ""
        )
        out.append(
            "<article class='project-card'>"
            f"<div class='project-slider-frame featured-media'>{media(p)}</div>"
            "<div class='project-card-body'>"
            "<p class='tag-row'>" + "".join(f"<span>{esc(t)}</span>" for t in tags) + "</p>"
            f"<h3>{esc(p['title'])}</h3><p>{esc(p['description'])}</p>"
            + tech_row(p)
            + f"<div class='project-actions'>{details}</div></div></article>"
        )
    return "\n".join(out)


def experience(data):
    return "\n".join(
        "<article class='timeline-item'>"
        f"<p class='timeline-period'>{esc(e['period'])}</p><h3>{esc(e['role'])}</h3>"
        f"<h4>{esc(e['company'])}</h4><p>{esc(e['description'])}</p></article>"
        for e in data["experience"]
    )


def skills(data):
    out = []
    for group in data["skillCategories"]:
        names = group.get("items") or [s["name"] for s in data["skills"] if s.get("category") == group["id"]]
        out.append(
            f"<article class='skill-category'><h3>{esc(group['title'])}</h3><ul>"
            + "".join(f"<li><span>{esc(n)}</span></li>" for n in names)
            + "</ul></article>"
        )
    return "\n".join(out)


# Labels around the reviews on the translated home pages. The reviews themselves stay in
# their original English: they are quotes, and a translation would put words in a client's mouth.
REVIEW_LABELS = {
    "en": {"rated": "Rated {rating} out of 5", "badge": "{platform} review", "fallback": "Client review"},
    "de": {"rated": "Bewertet mit {rating} von 5", "badge": "{platform}-Bewertung", "fallback": "Kundenbewertung"},
    "fr": {"rated": "Note : {rating} sur 5", "badge": "Avis {platform}", "fallback": "Avis client"},
}
TRANSLATED_HOMES = {"de": ROOT / "de" / "index.html", "fr": ROOT / "fr" / "index.html"}
# Reviewer countries as they appear in the data. A country missing here shows in English.
COUNTRY_NAMES = {
    "de": {"United States": "USA", "United Kingdom": "Vereinigtes Königreich", "Ireland": "Irland",
           "Italy": "Italien", "Bulgaria": "Bulgarien", "Hong Kong": "Hongkong", "Nigeria": "Nigeria",
           "Germany": "Deutschland", "France": "Frankreich", "Sri Lanka": "Sri Lanka",
           "Saudi Arabia": "Saudi-Arabien", "Australia": "Australien"},
    "fr": {"United States": "États-Unis", "United Kingdom": "Royaume-Uni", "Ireland": "Irlande",
           "Italy": "Italie", "Bulgaria": "Bulgarie", "Hong Kong": "Hong Kong", "Nigeria": "Nigeria",
           "Germany": "Allemagne", "France": "France", "Sri Lanka": "Sri Lanka",
           "Saudi Arabia": "Arabie saoudite", "Australia": "Australie"},
}


def testimonials(data, lang="en"):
    """Review cards, shared by index.html, portfolio.html and the translated home pages. The
    reviewer's username is a bold line, not a heading: a dozen usernames as headings cluttered
    the page outline."""
    labels = REVIEW_LABELS[lang]
    quote_lang = "" if lang == "en" else " lang='en'"
    picked = [t for t in data["testimonials"] if t.get("featured")] or data["testimonials"]
    out = []
    for t in picked:
        rating = t.get("rating") or 0
        stars = "★" * round(rating) + "☆" * (5 - round(rating))
        # Name the platform a review came from, so it can be checked. Falls back to the
        # unattributed label while `platform` is empty. Same rule as main.js.
        platform = str(t.get("platform") or t.get("source") or "").strip()
        badge = labels["badge"].format(platform=platform) if platform else labels["fallback"]
        country_name = COUNTRY_NAMES.get(lang, {}).get(t.get("country"), t.get("country"))
        country = f"<small>{esc(country_name)}</small>" if country_name else ""
        # German and French write 4,7 where English writes 4.7.
        number = f"{rating:.1f}" if lang == "en" else f"{rating:.1f}".replace(".", ",")
        spoken = f"{rating:g}" if lang == "en" else f"{rating:g}".replace(".", ",")
        author = f"<p class='testimonial-author'><strong>{esc(t['name'])}</strong>{country}</p>"
        out.append(
            "<article class='testimonial-card'>"
            + (f"<p class='testimonial-rating' aria-label='{esc(labels['rated'].format(rating=spoken))}'>"
               f"<span class='testimonial-stars' aria-hidden='true'>{stars}</span>"
               f"<span class='testimonial-rating-num'>{number}</span></p>" if rating else "")
            + f"<p class='testimonial-quote'{quote_lang}>“{esc(t['text'])}”</p>"
            + author
            + f"<span class='testimonial-badge'>{esc(badge)}</span></article>"
        )
    return "\n".join(out)


def write_blocks(path, blocks):
    page = path.read_text(encoding="utf-8")
    for name, content in blocks.items():
        pattern = re.compile(rf"(<!-- prerender:{name} -->\n).*?(<!-- /prerender:{name} -->)", re.S)
        if not pattern.search(page):
            raise SystemExit(f"marker prerender:{name} not found in {path.name}")
        page = pattern.sub(lambda m: m.group(1) + content + "\n" + m.group(2), page)
    # Rewrite in place: on some Windows drives, opening a file that a browser or editor has
    # open with "w" (truncate-on-open) fails with "Invalid argument".
    with open(path, "r+", encoding="utf-8", newline="") as f:
        f.seek(0)
        f.write(page)
        f.truncate()


def main():
    data = json.loads(DATA.read_text(encoding="utf-8"))
    blocks = {
        "featured": featured(data),
        "projects": projects(data),
        "experience": experience(data),
        "skills": skills(data),
        "about": esc(data["site"].get("about")),
        "testimonials": testimonials(data),
    }
    write_blocks(PAGE, blocks)
    # The home page shows the same reviews. They used to be hand-written here, so editing
    # the JSON changed portfolio.html and silently left index.html saying something else.
    write_blocks(HOME, {"testimonials": testimonials(data)})
    for lang, page in TRANSLATED_HOMES.items():
        write_blocks(page, {"testimonials": testimonials(data, lang)})
    print("prerendered", ", ".join(blocks), "(+ testimonials in index.html, de/, fr/)")


if __name__ == "__main__":
    main()
