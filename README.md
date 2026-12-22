# युवा गढ़ने की टकसाल — PYP Bihar के 32 वर्ष

A personal tribute site for the 32nd Foundation Day (स्थापना दिवस) of प्रांतीय युवा प्रकोष्ठ, बिहार.

Live: https://pypbihar.mrcodeyogi.in

## Structure

```
index.html        page
css/style.css     styles
js/main.js        animations, diya, greeting-card generator, sharing
assets/           optimized images (poster, logo, portrait, share preview)
CNAME             custom domain for GitHub Pages
.nojekyll         serve files as-is
.gitignore        keeps the original image.png / text.txt out of the repo
```

## Run locally

The greeting-card download needs a web server (not double-clicking the file):

```
python -m http.server 8000
```

Then open http://localhost:8000

## Deploy on GitHub Pages

1. Create a repo (e.g. `pyp-bihar`) and push these files to the `main` branch.
2. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. At your domain registrar's DNS settings for `mrcodeyogi.in`, add:

   | Type  | Host / Name | Value                     |
   |-------|-------------|---------------------------|
   | CNAME | `pypbihar`  | `<your-github-username>.github.io` |

4. Back in Settings → Pages, the custom domain should read `pypbihar.mrcodeyogi.in`.
   Once the DNS check passes (minutes to a few hours), tick **Enforce HTTPS**.

If you choose a different subdomain, update it in `CNAME`, the `og:` tags in `index.html`
and `SITE_URL` in `js/main.js`.
