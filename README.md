## Maintenance record (2026-12-24)

- Upstream repository rename (`chaitin/MonkeyCode` -> `chaitin/MonkeyAI`, page and API checks HTTP 200 and `git ls-remote https://github.com/chaitin/MonkeyAI.git HEAD` = `1d8dbd235e01ef6f104b84e7345224729c8773da` on 2026-12-24; repository license AGPL-3.0): updated `site.config.json` `upstream` (community issue links now use `https://github.com/chaitin/MonkeyAI/issues`, HTTP 200), the About upstream label in `scripts/build.mjs`, the upstream link in this README, homepage FAQ `answer1` and `answer2` in `src/i18n.mjs` (`answer3` pricing and free-review rules untouched), and all GitHub links in guide `sourceUrls`. No `github.com/chaitin/MonkeyCode` URL remains anywhere in guide data.
- Models (`src/data/models-core.json` and `src/data/models-extended.json`): 9 of 10 families re-checked on official docs/pricing pages and set to `reviewed: 2026-12-24`: Gemini (flagship Gemini 4 Carbon at 1M context and USD 4 / USD 20 per million, cache USD 0.20; Gemini 4 Argon shut down 2026-12-15 and routed to Carbon; Gemini 4 Neon USD 3/15 and `gemini-helium` USD 1.50/7.50; 3.8 Flash/Live marked previous generation; 2.5 Flash/Pro deprecated; Nano Banana 3, Gemini Omni Flash, Genie 4 and Lyria 4 added; `3.8 Flash TTS` line), Claude (Fable 5.2 USD 8/40, Opus 5.6 USD 4/20, Sonnet 5.6 USD 2/10, Haiku 5.5 from USD 0.10/0.50, retirement dates, Opus 4.5 deprecated and Sonnet 4.5 retired on Anthropic API, choosing-a-model guidance and Mythos 5.2 restricted program access), DeepSeek (`deepseek-flash` underlying model updated to `DeepSeek-V4.1-Flash-1214` from 1017; `deepseek-v4-pro` = DeepSeek-V4-Pro-0813; off-peak/peak pricing; in-model server-side search/fetch per-request fee stopped since 2026-11-18 with tokens billed as context, while standalone Search/Fetch API remains USD 0.75 per 1,000 successful requests), Qwen (`qwen4-max` for complex reasoning, `qwen3.7-plus` balanced, `qwen3.8-flash` fast, third-party `glm-5.4` and `deepseek-v4.1-flash-1214`), Mistral (assistant brand Mistral Vibe formerly Le Chat, Vibe Work and Vibe Code; Mistral Large 4 GA `mistral-large-4-0` 1050B/52B MoE at 1M context USD 0.7 / USD 2.1 per million; Public Preview on 2026-12-17 Mistral 5 Nano 95B/6.7B and Mistral 5 Flash 422B/24B), Grok (`grok-4.7` 500k context, May 2026 knowledge cutoff, under-200k USD 2/6 and 200k-plus USD 4/12 tiers, notes that `docs.x.ai` redirects to `docs.grok.com` in browsers while keeping allowlisted source host), Kimi (`kimi-k3.1-pro` primary plus open `kimi-k3`, new `kimi-k3.2-flash` at 1M context and USD 0.30/1.20 with cache USD 0.006 not yet self-serve and requiring sales enablement, K2.x closed to new accounts registered after 2026-11-01 with planned late-December deprecation), GLM (flagship `GLM-5.4` with Loop Transformer description, 1M context / 128K output, Coding Plan availability at 1.5x GLM-5.3 quota; `GLM-5.3-Flash` kept for visual coding) and OpenAI (GPT-6.3 Astra USD 8/40 line and shutdown schedule re-verified consistent; dates refreshed to 2026-12-24).
- `llama` was left byte-identical at `reviewed: 2026-11-10` because `dev.meta.ai` returned HTTP 403 during this check (Hugging Face still lists Llama-4 Scout and Maverick) and current official text could not be verified.
- Tools (`src/data/tools.json`): 5 of 14 set to `reviewed: 2026-12-24` after official checks (`ollama`, `adobe-firefly`, `localai`, `notebooklm`, `orkas`); for `ollama` and `orkas` taglines and lead paragraphs are kept concise to respect the 90-character title and 165-character description checks, with full plan prices, quotas and agent counts placed in `caveat`. The other 9 tools keep their previous `reviewed` dates: `perplexity` (`perplexity.ai/hub` returned HTTP 403), `blender` (main page still says 5.3 while its cited LTS page returned HTTP 403), and 7 tools (`chatgpt`, `claude`, `gemini`, `cursor`, `github-copilot`, `comfyui`, `hugging-face`) not deep-audited line by line today.
- Guides (37 total): 6 deeply re-checked against official pages fetched HTTP 200 on 2026-12-24 and set to `reviewed: 2026-12-24`: `getting-started`, `self-hosting`, `install-with-official-installer`, `use-a-knowledge-base`, `choose-a-monkeyai-client` and `account-and-device-settings`. Every `sourceUrls` link on those six returned HTTP 200 today (on `choose-a-monkeyai-client`, raw large installer binary URLs were replaced in `sourceUrls` by official download landing pages and official docs pages to avoid accidental multi-hundred-megabyte downloads from Sources, while exact byte sizes from HTTP 206 Range probes are recorded in the article text and table).
- The other 14 guides that mentioned `MonkeyCode` had only repository name or link updates and keep their previous `reviewed` dates: 13 had `MonkeyCode` only in `sourceUrls` (`ai-workflows`, `models-and-mcp`, `workspace-permissions-and-mcp-safety`, `choosing-models-for-code-and-documents`, `choosing-an-ai-model`, `backup-and-upgrade-self-hosted-monkeyai`, `configure-team-model`, `mcp-team-connector-setup`, `mcp-connector-troubleshooting`, `long-documents-and-spreadsheets`, `team-collaboration-and-audit-trail`, `resume-and-reapprove`, `export-and-retain-deliverables`; locale sections and `reviewed` identical to HEAD); `contributing` had the repository slug updated plus `s3` license wording and `sourceUrls` (`s0.paragraphs[0]` left byte-identical and `reviewed` unchanged); `install-from-source-docker-compose` had `s0.code` clone lines updated to `chaitin/MonkeyAI` while keeping pinned commit `0d525d063d54efe2788c2b7e4c29980d0b82c17e`, a rename note appended to `s0.paragraphs[0]`, and `sourceUrls` updated (`reviewed` unchanged). The remaining 17 guides never referenced `MonkeyCode` and are unchanged.
- Corrections and additions grounded in 2026-12-24 pages and script: README now also recommends at least 15 GB disk (matching tutorial 1 core / 1 GB RAM, >= 15 GB disk, root, Docker Compose >= 2.20 and default HTTPS 443 with HTTP 80 redirect); tutorial online command omits `-k` while README still uses `curl -kfsSL`; bootstrap script (88 lines, 4,825 bytes) read and exact read-only preflight `sh install.sh --non-interactive --check-only` documented; tutorial lists 3 fields (directory default `/data/monkeyai`, ports HTTP 80 / HTTPS 443 via Tab, team-reachable address with non-443 HTTPS port explicit) and does not print the older 12-byte/32-character password rules; FAQ keeps `docker system prune -af` (with host-wide warning) alongside targeted prunes, says registry `/v2/` HTTP 401 is normal and documents device authorization failures, but no longer publishes `MONKEYAI_INITIAL_ADMIN_PASSWORD`, the password-recovery `reset` command or the 200/401/404/502 login status table — guide text and its `s4` code block now state that removal and point to the current member-management 16-character one-time random password reset (which revokes sessions, OAuth tokens and verification codes). Remote guide title and standalone Linux Runtime rules (sudo as normal user vs root, Settings, Device, standalone run) also updated.
- `docs/source-research.md` received a dated `Recheck, 2026-12-24` section recording exact URLs, HTTP statuses, package byte sizes, and the precise scope of what was and was not re-audited.
- Verification (non-deploy local gates only; nothing deployed, no installer or container executed): `node scripts/build.mjs` exit 0; `npm run check` exit 0 (site check 0 issues across 205 HTML files, 204 sitemap URLs, 37 guides, 14 tools and 10 models; search 117 checks, ai-robots, community links, 37-guide language parity, worker 60 checks and deploy-config 17 checks all passed). `npm run check:browser` and production verification scripts were not run.# MonkeyAI Community

## Maintenance record (2026-12-23)

- Fixed `scripts/check.mjs` to fall back from `python3` to `python` on Windows (the `python3` alias exits 9009), and added `.gitattributes` (`*.svg text eol=lf`) so the 7 tracked logo SVGs keep their reviewed hashes when checked out with autocrlf.
- Verification: `node scripts/build.mjs` plus `node scripts/check.mjs` report 0 issues; the community, languages, search, worker, deploy and ai-robots checks all exit 0.
- AI model profiles content refresh (2026-12-23): updated `openai-gpt`, `claude` and `gemini` in `src/data/models-core.json` (`reviewed: 2026-12-23`, localized `overview` and `accessNote` in en/zh/es, added cited official sources) from pages read on 2026-12-23: OpenAI API Models catalog (GPT-6.3 Astra $8/$40, GPT-6.2 Sol $2/$10, GPT-6.1 Terra $1/$5, GPT-6 Luna $0.1/$0.5, 1.05M context/128K output; gpt-5/o3 shutdowns on 2026-12-11 and whisper-1 / gpt-4o-transcribe shutdown on 2027-02-26), Anthropic model overview/deprecations (Opus 5.6 recommended over Opus 5.5 for most workloads, $4/$20; Fable 5.2 $8/$40, Sonnet 5.6 $2/$10, Haiku 5.5 from $0.10/$0.50 and retirement dates), and Gemini API models (Gemini 4 Argon New Stable, Gemini 3.8 Flash/Live, Nano Banana 2.1, Imagen 4 marked shut down and 2.5 models restricted to prior active users). Re-verified `npm run build` and full `npm run check` (exit 0).

[![Build and check](https://github.com/ct-jaryn/monkeyai-community/actions/workflows/check.yml/badge.svg)](https://github.com/ct-jaryn/monkeyai-community/actions/workflows/check.yml)
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

An independent, multilingual community for practical MonkeyAI guides, AI tools and model discovery. Explore the website at [monkeyai.online](https://monkeyai.online/). English, 简体中文 and Español are available.

## Overview

This repository holds the source of the community website: a static, dependency-free site generator plus the English, Chinese and Spanish content behind it. It publishes practical guides, a tool directory, sourced model-family profiles and community pages, and it documents how listings are reviewed so that a listing reads as a reviewed record rather than an advertisement.

- **Live:** https://monkeyai.online/
- **Stack:** Node.js static generator (`scripts/build.mjs`), no npm dependencies, no runtime framework
- **Deploy:** Cloudflare Workers static assets (`deploy/cloudflare-workers/`)
- **Languages:** `en`, `zh`, `es`

This is an enthusiast community, independent of Chaitin and the upstream [MonkeyAI](https://github.com/chaitin/MonkeyAI) project. Product issues belong in the upstream tracker; this repository maintains the community website and directory. A listing or contribution does not imply endorsement by the original project or its maintainers.

## Listing and sponsorship terms

These paragraphs are part of the published policy and are asserted by `scripts/check-community.mjs`; edit them in all three languages together.

AI tools from small companies, startups and independent developers can apply for free review by emailing contact@monkeyai.online. Review follows queue order, with no fixed date and no guarantee of approval. A GitHub account is not required. Products from large or well-known companies are not eligible for free review and need a paid listing, starting at Express for $7. Non-AI tools need the same paid listing. A labelled home-page feature is $15 for 30 days. An approved listing may also be listed on our related sister directories. Current price, refund, and placement terms are on the [sponsor page](https://globalaiproductindex.com/sponsors/#express-listing). Listing pages describe purpose and limits honestly, or say that a limit is unknown, and include a disclaimer. This site does not own, operate, or endorse third-party products. Visitors judge legality, copyright, platform terms, privacy, and security. Paid placements are labelled Sponsored. These notes do not claim to remove legal responsibility. The mailto link only prepares a draft and nothing is delivered until you send it. Code changes still use pull requests.

小公司、初创团队和独立开发者的 AI 工具可以申请免费审核，请发到 contact@monkeyai.online，不需要 GitHub 账号。审核按队列顺序进行，没有固定日期，也不保证通过。大型或知名公司的产品不能申请免费审核，必须付费收录；非 AI 工具也必须付费收录，最低为 Express 7 美元。首页推荐 15 美元 / 30 天。通过的收录可能会被列入我们的相关姐妹目录。价格、退款和展示以赞助页当前条款为准。收录页如实说明用途和已知限制；未知就写未知，并附有说明。本站不拥有、不运营、不背书第三方产品。访客自行判断合法性、版权、平台条款、隐私和安全。赞助展示会标注。这些说明并不声称能绝对免除法律责任。mailto 只准备一封草稿，在你发送之前并不会送达。代码修改仍请使用 Pull Request。

Las herramientas de IA de empresas pequeñas, startups y desarrolladores independientes pueden solicitar la revisión gratuita escribiendo a contact@monkeyai.online, sin cuenta de GitHub. La revisión sigue el orden de la cola, sin fecha fija y sin garantía de aprobación. Los productos de empresas grandes o conocidas no pueden optar a la revisión gratuita y necesitan una ficha de pago, desde Express a 7 USD. Las herramientas que no son de IA necesitan la misma ficha de pago. La portada etiquetada cuesta 15 USD por 30 días, según las condiciones vigentes. Una ficha aprobada puede figurar también en nuestros directorios hermanos relacionados. Cada ficha describe con honestidad el uso y los límites conocidos, o que son desconocidos, e incluye un aviso. Este sitio no posee, no opera ni respalda productos de terceros. Quien visita juzga legalidad, derechos de autor, condiciones, privacidad y seguridad. Lo pagado se marca como Sponsored. Estas notas no eliminan la responsabilidad legal. El enlace mailto solo prepara un borrador y no se entrega hasta que lo envías. Los cambios de código siguen en pull requests.

## Repository layout

| Path | Purpose |
| --- | --- |
| `site.config.json` | Site origin, upstream and community repository links |
| `src/i18n.mjs`, `src/community-ui.mjs` | English, Chinese and Spanish interface text |
| `src/data/tools.json`, `src/data/logos.json` | Tool listings and logo metadata |
| `src/data/guides.json`, `src/data/docs-*.json` | Community guides and their translations |
| `src/data/models-*.json` | Sourced model-family profiles |
| `src/*-pages.mjs`, `scripts/build.mjs` | Static page templates and generator |
| `public/` | Styles, browser interactions, fonts and attributed assets |
| `scripts/check*.mjs` | Site, search-behaviour and robots validation |
| `deploy/cloudflare-workers/` | Live Workers static-asset config. No zone credentials or tokens. |
| `docs/logo-sources.json`, `docs/research/` | Asset provenance and source research |

## Getting started

Requires Node.js 20+ and Python 3. There are no npm dependencies to install.

```sh
npm run build
npm run check
npm run dev
```

Open `http://127.0.0.1:4173/`. Build generates static output in `dist/` and `route-manifest.json`.

**The build clears `dist/` on every run:** work in a clean checkout and back up any local-only files there first. The preview server handles directory URLs and missing pages.

Search-engine verification values are optional. For a deployment that needs them, provide `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` as environment variables, or use an ignored `site.config.local.json` on your own machine. Do not commit local settings or credentials.

## Verification

| Command | What it checks |
| --- | --- |
| `npm run build` | Regenerates `dist/` and `route-manifest.json` from `src/` |
| `npm run check` | Runs the whole `scripts/check*.mjs` chain: site output, search behaviour, AI-robots, community links, language parity, Worker config and deploy config |
| `npm run check:browser` | Drives the built site in a throwaway Chrome profile: phone-width layout, 24 px minimum control height, search and keyboard flows, focus rings, mobile menu, language menu, print styles |

`scripts/check-search.mjs` runs the delivered browser script against a small DOM shim, so the search dialog and the guide-index filter are tested without installing a browser. It also fails when the client script reads an interface string that the page data does not carry. The same run compares the interface tables key by key across English, Chinese and Spanish, so a blank or missing translation is a failed check.

Fonts: the two woff2 files in `public/fonts` are Latin subsets of the DM Sans and Manrope variable families. `npm run check` fails when page text uses a character the subsets no longer cover (CJK and symbols such as ≠ render from system fonts). `python3 scripts/subset-fonts.py` reads `dist/` and rewrites both fonts with `docs/font-coverage.json`; it takes `--from DIR` with the full upstream files when new text needs a glyph that was cut.

`npm run check:browser` starts its own local server and a throwaway Chrome profile, then drives the site the way a visitor would. It also fails when a page fetches more than two font files or when weight 550 lays out exactly like 600, and when a tool card falls back to a PNG twin or the raster logos on `/tools/` exceed 20KB.

A local Chrome can render the built site without any automation server:

```sh
cd dist && python3 -m http.server 8797 --bind 127.0.0.1 &
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --hide-scrollbars --user-data-dir=/tmp/mai-chrome \
  --window-size=1120,1100 --screenshot=/tmp/page.png \
  http://127.0.0.1:8797/docs/getting-started/
```

Headless Chrome refuses to lay out narrower than 500 CSS pixels from the command line, so the screenshot flag cannot reach phone widths; `npm run check:browser` overrides the viewport through the DevTools protocol instead.

## Maintainer status

### 2026-12-18 production release

Published `366c9cfcf44878f453124e3281ee4fcb56a91fc6` to `monkeyai-online-static` as Worker version `09e99380-6b9b-41f3-9c7d-d29254f862f5`. Wrangler read 658 files, uploaded 223 new or modified assets and reused 226.

Node fetch with `Cache-Control: no-cache` and redirects disabled returned HTTP 200 for all 32 production URLs checked on https://monkeyai.online/: the two new guides, four related guides and the docs and tools indexes in all three languages, plus the sitemap, both llms files and all five JSON API endpoints. The sitemap, both llms files and `/api/docs.json` contained both new slugs and the 2026-12-18 date. The API reported 37 guides.

On 7a16676 the original Back check passed in isolation but failed five times in six repeated traversals. Search now releases the modal lock before same-tab navigation and returns focus without scrolling. Six traversals passed after the fix; the permanent test repeats the same assertions three times. Build and check passed (204 indexable routes, 37 guides); browser: 639 checks passed. The docs indexes gzip to 17,996 / 19,612 / 18,392 bytes (en / zh / es).

The prior 198 routes had incoming HTML links and JSON-LD, but only seven English guide pages had column headers. The short project/session guide now links to a resumption decision table; the deck guide links to a file acceptance table. Both new workflows include a visible FAQ and reciprocal links. The operations README was readable, but the official session and deck pages exposed only titles in the review browser. Approval persistence, native export options and default retention remain unknown. November model reviews were not refreshed.

### Previous production snapshot

Checked against `origin/main` on 2026-12-09.

- **Site:** an independent community guide for MonkeyAI (百智办公 in Chinese), plus a reviewed tool directory and sourced model-family profiles. English, simplified Chinese, and Spanish stay in parallel. It is not the product site and not a copy of a sister directory.
- **Content release:** `857f642ab333ba97bef6de273d80be7d88a8922c` (2026-12-09), on `origin/main` and in production. It adds two workflow guides in all three languages: long documents and spreadsheets, and team collaboration with a reviewable audit trail. Each guide has seven sections, dated official sources, stop conditions, tables and an acceptance checklist.
- **Production:** that commit is on https://monkeyai.online/. The production publish on 2026-12-09 recorded Worker version `7491142e-0eac-4400-a5ef-54a61ea9b64a`. The deploy read 640 asset files and uploaded 216 changed files; 221 were already present. A fetch with `Cache-Control: no-cache` returned 200 for the six localized guide URLs, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt` and `/api/docs.json`, and each carried the new slugs and the 2026-12-09 review date.
- **Checks:** `npm run build` produced 198 localized pages plus the 404, sitemap and robots files. `npm run check` passed with 0 issues: 199 HTML files, 198 indexable routes, 35 guides, 14,765 internal links and a 61 KB search index. The three `/docs/` index pages gzip to 17,520, 19,025 and 17,901 bytes, under the 22,528-byte budget. `npm run check:browser` ran 623 checks with one failure, `search: Back returns to y=0 instead of 600`, on Chrome 158.0.8127.108. `public/app.js`, the styles and `/tools/` were unchanged in this commit, so the new guides do not explain that failure; it remains an open browser-check issue for a separate fix.
- **Left untouched:** pull request #2 (`pranshuchittora:add-agent-qa-20261110`) and the zone Redirect Rules. Redirects for http to https and www to the apex stay in Cloudflare (Rules > Redirect Rules). This repository does not contain that rule; `worker.js` only keeps a fallback.

### Repository cleanup (2026-12-23)

All 17 remote branches other than `main` were deleted on 2026-12-23 and the pull requests open against them were closed. Pull request #2 (`pranshuchittora:add-agent-qa-20261110`) comes from a fork and remains open. `main` is the only branch; no site content changed.

## Deployment

Preview locally with `npm run dev` and open `http://127.0.0.1:4173/`. The live site is Cloudflare Workers static assets. The Worker files are in `deploy/cloudflare-workers/`. Zone credentials, tokens, and account data are not stored in this repository. Staging, recorded there as `monkeyai-online-static-staging.jaryn1557.workers.dev`, is noindex. This repository does not document a second staging command.

`scripts/check-deploy.mjs` validates the deploy configuration as part of `npm run check`. The `Build and check` workflow (`.github/workflows/check.yml`) is manual only. It does not deploy, and a content change is not a reason to run it.

The production publish already used by this repository is:

```bash
npm run build && npm run check
cp deploy/cloudflare-workers/_headers dist/_headers   # the generator no longer writes _headers
cd deploy/cloudflare-workers && npx wrangler@4.160.0 deploy --config wrangler.jsonc --keep-vars
```

Rollback, when a deploy has already happened, is `npx wrangler rollback <previous-version-id>` from that same directory. Leave the zone Redirect Rule in place. Do not run the deploy from a content pull request.

## Privacy, licensing and safety

The site has no account system. Saved tools use browser localStorage and search runs locally. Google Analytics 4 loads only after a visitor accepts analytics cookies; until then the measurement script is not requested. The choice is stored in localStorage and can be changed on the About page. The hosting provider may process request logs, and Cloudflare may inject Web Analytics. See the live site's About page. Never submit credentials, private URLs, personal data or confidential logs to this public repository.

## Contributing

**Everyone is welcome to help maintain the site.** Suggest an AI tool or a GitHub repository, report a problem, improve a guide or translation, or open a pull request:

- [Prepare an email draft for a tool suggestion](mailto:contact@monkeyai.online?subject=MonkeyAI%20Community%20tool%20suggestion) (this opens a draft; it is not delivered until you send it)
- [Report a website issue](https://github.com/ct-jaryn/monkeyai-community/issues/new?template=bug-report.yml)
- [Browse issues](https://github.com/ct-jaryn/monkeyai-community/issues) and [pull requests](https://github.com/ct-jaryn/monkeyai-community/pulls)
- Read [CONTRIBUTING.md](CONTRIBUTING.md), [community conduct](CODE_OF_CONDUCT.md), and the [security policy](SECURITY.md)

欢迎推荐 AI 工具和 GitHub 仓库，也欢迎提交 Issue、PR、文档与翻译。Puedes proponer herramientas y repositorios, informar de problemas y mejorar el sitio en español.

## License

Original repository contributions are available under the [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE) (`LicenseRef-MITNC-1.0`) — MIT-style permissive terms for everyone except Anthropic, PBC and its affiliates/models. Third-party logos, trademarks and fonts have separate terms; see [THIRD_PARTY.md](THIRD_PARTY.md). Guides are independent summaries and do not replace the official documentation. Tool listings are reviewed and are not endorsements or paid rankings.
