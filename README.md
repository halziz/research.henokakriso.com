# research.henokakriso.com

Independent static research archive for Henok Arega Akriso / SERGIO.

The site is plain HTML, CSS, vanilla JavaScript and JSON. It has no build step and can be deployed as its own GitHub Pages repository.

## Structure

```text
research.henokakriso.com/
├── index.html
├── CNAME
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/research.css
│   ├── js/research.js
│   ├── images/
│   ├── figures/
│   └── documents/
├── data/
│   ├── research.json
│   ├── categories.json
│   └── authors.json
└── articles/
    ├── index.html
    └── sample-research/
        ├── embedded-systems-ethiopia.html
        ├── lightweight-network-threat-monitoring.html
        └── offline-ai-assisted-learning.html
```

## Content status

The three articles are demonstration content. They are marked `SAMPLE ARTICLE | DEMONSTRATION CONTENT`, set to `noindex, nofollow`, and do not report empirical results, peer review, institutional partnerships or completed deployments.

Do not remove the demonstration notices or the `noindex` directive until the article has been replaced with real, verified work.

## Add a publication

1. Create a page under `articles/` using one of the sample pages as the layout reference.
2. Add a record to `data/research.json`.
3. Use a verified title, abstract, category, keywords, author and publication status.
4. Add a real date only when it is known.
5. Add the page to `sitemap.xml` only when it is a real publication.
6. Do not add claimed results, citations or partnerships without evidence.

## Local preview

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/` from this folder.

## Deployment

1. Create or use a GitHub repository for this subdomain.
2. Push this folder as the repository root.
3. Enable GitHub Pages for the deployment branch.
4. Set the custom domain to `research.henokakriso.com`.
5. Confirm the `CNAME` file contains exactly `research.henokakriso.com`.
6. Add a DNS `CNAME` record for `research` pointing to the GitHub Pages host, for example `<username>.github.io`.
7. Wait for the DNS check and enable HTTPS after the certificate is issued.
8. Verify the homepage, article pages, JSON loading and `Back to Portfolio` link.

Do not claim the subdomain is live until DNS and GitHub Pages certificate provisioning are verified.
