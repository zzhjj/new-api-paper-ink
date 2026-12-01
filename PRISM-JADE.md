# Prism Jade: installation and verification

[简体中文](PRISM-JADE.zh_CN.md) · [Project overview](README.md)

Jade is the December 1, 2026 UI release of this unofficial [New API](https://github.com/QuantumNous/new-api) fork. The page container is transparent; the document itself has a solid light or dark background. Pointer highlights and subtle tilt are local to glass panels. Paper & Ink screenshots describe an older design.

## Try the deployed source locally

From a machine with Git and Docker, build the pinned Jade revision. Upstream images do not include this UI. The example uses a new named volume and a loopback-only port; it does not reuse a production database.

```sh
git clone https://github.com/zzhjj/new-api-paper-ink.git
cd new-api-paper-ink
git checkout 2855c84
docker build -t new-api:prism-jade .
docker run --name prism-jade-demo -p 127.0.0.1:3030:3000 \
  -v prism-jade-demo-data:/data new-api:prism-jade
```

Open <http://127.0.0.1:3030> and complete setup if prompted. The container keeps running in the foreground; use a second terminal for the checks below. For an existing Compose installation, back up the database and configuration and keep the previous image. Change only the application image to your locally built tag; retain the original mounts, environment and port mappings. Do not replace your Compose file with the demo command.

## Develop from source

From the repository root, use Bun 1.4.4 and Go 1.26.10 (as pinned in the [Dockerfile](Dockerfile)). Build the frontend first: the Go binary embeds `web/dist`. Use a disposable development database.

```sh
cd web
bun install --frozen-lockfile
bun run typecheck
bun run build
cd ..
go run .
```

For live UI editing, run `bun run dev` from `web/` in a second terminal. Open the URL printed by the dev server; its proxy defaults to `http://localhost:3000`.

## Compatibility and release checks

- Jade changes presentation, not the API or authentication contract. Use the matching fork backend: its optional repeated `status` filter on `GET /api/token/search` is not guaranteed to work on stock upstream.
- The Playground image studio uses `POST /v1/images/generations`. Do not use it for a smoke test: a generation may be billed. Channel latency badges report measured response times, not guaranteed availability.
- Run these read-only checks without credentials. Expect `success: true` in the status JSON and HTTP `401` for the current-user endpoint. In a browser, also check the home page, sign-in, both themes and keyboard focus. If the old design appears, check the application image and cached HTML before changing any data.

```sh
base=http://127.0.0.1:3030
curl -fsS "$base/api/status"
curl -sS -o /dev/null -w '%{http_code}\n' "$base/api/user/self"
```

The December 1 staging and public checks confirmed the Jade assets, status response and anonymous authentication rejection. They were not a full browser, database or billing test matrix. The November test counts in the [historical notes](PAPER-INK.md) apply to the previous release.

## Attribution

The gateway and most of the frontend are the work of QuantumNous and the New API contributors. Keep [LICENSE](LICENSE), [NOTICE](NOTICE), [third-party notices](THIRD-PARTY-LICENSES.md) and the visible upstream link. The shared footer retains the required text: **Frontend design and development by New API contributors.**
