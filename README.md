# DevOps Junior Resume Site

Single-page resume site with tabbed sections, animated buttons, multi-language support (EN/RU), and print-friendly layout. Built with vanilla HTML5, CSS3, and JavaScript.

## Run Locally

### Option 1: Python HTTP server

```bash
cd resume
python3 -m http.server 8000
# Open http://localhost:8000
```

### Option 2: Docker

```bash
cd resume
docker build -t resume-site .
docker run -p 8080:80 resume-site
# Open http://localhost:8080
```

### Option 3: Docker Compose

```bash
cd resume
docker-compose up
# Open http://localhost:8080
```

## Deploy

- **Static hosting**: Deploy the `resume/` directory (index.html, css/, js/, i18n/, assets/) to GitHub Pages, Netlify, or any static host.
- **Docker**: `docker build -t resume-site .` then run on your host.

## DevOps

- **CI/CD**: `.github/workflows/ci.yml` — lint and validate (add html-validate, stylelint as needed)
- **Docker**: Dockerfile uses nginx:alpine to serve static files
- **Containerization**: docker-compose for local development

## Adding Your PDF Resume

Place your resume PDF as `assets/resume.pdf` so the Download PDF button works.

## Adding a Language

1. Copy `i18n/en.json` to `i18n/{code}.json` (e.g. `de.json`)
2. Translate all values
3. Add the code to `languages` in `js/app.js` (CONFIG.languages)
4. Validate against `specs/001-devops-resume-site/contracts/i18n-schema.json` if using a schema validator

## Prerequisites

- Modern browser (Chrome, Firefox, Safari, Edge)
- For Docker: Docker Engine 20+
- For local dev: Python 3 (for `python -m http.server`)

Note: Opening `index.html` directly via `file://` may cause i18n fetch to fail (CORS). Use a local HTTP server.
