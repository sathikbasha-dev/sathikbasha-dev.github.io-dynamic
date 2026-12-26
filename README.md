# Dynamic Portfolio

A dynamic Java Full Stack Developer portfolio powered by a Cloudflare Worker API and D1 database.

## Architecture

- Frontend: HTML, CSS and JavaScript hosted with GitHub Pages.
- API: Cloudflare Worker at `https://portfolio-api.sathikbashaj8.workers.dev`.
- Database: Cloudflare D1 (`portfolio-db`).
- Content management: the existing admin dashboard at [admin.html](https://sathikbasha-dev.github.io/admin.html).

## GitHub Pages

Enable GitHub Pages in **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**.

The expected site URL is:

https://sathikbasha-dev.github.io/sathikbasha-dev.github.io-dynamic/

The frontend reads profile, employment, projects, skills and certifications from `GET /api/public`.