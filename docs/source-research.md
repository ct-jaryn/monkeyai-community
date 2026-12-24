# Upstream source notes

Reviewed on **2026-10-27 (Asia/Shanghai)** for the independent MonkeyAI Community international site.

## Identity and provenance

- Official repository: [chaitin/MonkeyCode](https://github.com/chaitin/MonkeyCode).
- Chinese product site: [work.baizhi.cloud](https://work.baizhi.cloud/).
- Chinese product documentation: [work.docs.baizhi.cloud](https://work.docs.baizhi.cloud/).
- Deployment and operations reference: [monkeyai/README.md](https://github.com/chaitin/MonkeyCode/blob/main/monkeyai/README.md).
- Repository license: [LICENSE](https://github.com/chaitin/MonkeyCode/blob/main/LICENSE).
- Product issue tracker: [upstream issues](https://github.com/chaitin/MonkeyCode/issues).

The official repository links both supplied reference sites. Its README names the product **百智办公 · MonkeyAI**. The repository's historical name is MonkeyCode. This community site is independently authored and must not imply official ownership, support, endorsement, or a separate upstream software distribution.

## Verified product facts

The reviewed repository and product site describe a team AI workspace for office, coding, and design work. Office examples include presentations, documents, spreadsheets, and file organization. Coding examples include architecture, code generation, and fixes. Creative examples include posters and interface design. Teams can share models, knowledge bases, skills, experts, MCP connectors, and rules; administrator capabilities cover access, usage audit/statistics, and resource billing.

The upstream repository identifies its license as AGPL-3.0. This is a statement of the repository's declared license, not legal advice or a claim that third-party assets share the same license.

## Verified connection and platform details

The README instructs demo desktop users to connect to `https://demo.work.baizhi.cloud/` and sign in using an emailed verification code. At review time, download links existed for Windows x64, macOS Apple Silicon, macOS Intel, and Linux x64. Android, iOS, Linux ARM64, and HarmonyOS desktop were listed as forthcoming. Downloads should link through the official product page rather than freezing versioned installer URLs in community content.

Platform support, demo access, versions, and plan entitlements can change. The guides therefore direct readers to upstream for current builds and do not copy product pricing, live star counts, competitor comparisons, or service promises.

### Download-section recheck, 2026-11-26

The homepage at https://work.baizhi.cloud/ was fetched again on 2026-11-26, including the HTML of the `clients` section, and the README at https://github.com/chaitin/MonkeyCode/blob/main/README.md was read the same day. The two pages do not list the same clients.

The homepage controls that day linked a browser demo at https://demo.work.baizhi.cloud/, an Android package, a China App Store listing for 百智办公平台 (https://apps.apple.com/cn/app/id6829699295), Windows x64, a separate Windows 7 x64 build, macOS Apple Silicon, macOS Intel, Linux x64 (AppImage and deb), Linux ARM64 (AppImage and deb), and UnionTech UOS via the Linux x64 AppImage. Kylin had an empty address and the label 麒麟应用市场. HarmonyOS phone and HarmonyOS desktop were disabled and labeled 敬请期待.

The README still listed only the browser demo, Windows x64, macOS Apple Silicon, macOS Intel, and Linux x64, and still marked Android, iOS, Linux ARM64, and HarmonyOS desktop as forthcoming. It did not mention the Windows 7 build, UnionTech UOS, Kylin, or HarmonyOS phone.

HEAD requests the same day returned HTTP 200 for the Android package, the Windows 7 installer, the Linux x64 deb, and the Linux ARM AppImage and deb. The Android response identified an Android package of 42,786,493 bytes with Last-Modified 2026-11-23 06:04:11 GMT. None of those packages was installed. The App Store listing said the app is for iPhone, requires iOS 16.6 or later, lists Simplified and Traditional Chinese, names 北京长亭科技有限公司 as the developer, is labeled free on that store page, and was not verified for macOS. That store label is not a team plan, and other storefronts were not checked.

The homepage and the README both still show 1 CPU core and 1 GB of RAM as a lightweight start, and both still show a one-line installer that passes `curl -k`. Those lines are not a capacity guarantee and are not the command the installation guide recommends. Plan prices and the homepage comparison with other products were not copied.

## Verified deployment boundaries

The main README describes a lightweight starting configuration of one CPU core and 1 GB of memory. It does not establish a capacity guarantee for every workload.

The source-based operations README documents copying `.env.example` to `.env`, setting database and initial administrator passwords, and using `docker compose up --build` inside the repository's `monkeyai` directory. It gives `http://localhost:8080` as the initial address and documents `MONKEYAI_PUBLIC_URL` for the externally used address, with HTTPS recommended for production.

That operations reference also documents persistent runtime identity state in the `runtime` volume and, when automatic TLS is enabled, certificate/ACME state in the `acme` volume. Maintenance that removes volumes may destroy state. The community deployment guide does not execute commands or claim installation verification.

The product FAQ expressly distinguishes server data ownership from external service processing: configured outside models and tools may receive relevant task content. Do not promise that self-hosting keeps every operation offline or every piece of data within one server.

## Documentation structure and limits

The help site's visible top-level navigation is:

- Getting started / 开始使用
- Core capabilities / 核心能力
- Team administrator configuration / 团队管理员配置
- Advanced tutorials / 进阶教程

Direct section URLs observed:

- [Getting started](https://work.docs.baizhi.cloud/node/01a14440-770b-76fc-894d-028d7a10544b)
- [Core capabilities](https://work.docs.baizhi.cloud/node/01a14442-4624-7c76-891e-f085de6b953c)
- [Team administrator configuration](https://work.docs.baizhi.cloud/node/01a14442-6c77-7072-8a8b-193d38158098)
- [Advanced tutorials](https://work.docs.baizhi.cloud/node/01a167cb-3a29-7041-81c2-9c177a61404c)

Public web extraction returned the documentation shell and navigation but not complete article bodies. It is therefore insufficient evidence for a claim that the complete Chinese manual has been translated. The five guides in `src/data/guides.json` are original community explanations, available in English, Simplified Chinese, and Spanish, with their own source links. They avoid inventing current interface field names or provider compatibility.

## Collection conditions and verification scope

Collection used the web browsing service; its egress region was not supplied. Initial direct URL attempts failed, while following the verified links from the official GitHub page returned the product site and documentation shell. A sandbox-local `curl` attempt failed at DNS resolution. These observations do not prove any geographic access policy or US/EU user availability.

Research establishes source attribution and the facts above. It does not establish successful deployment, actual model/connector execution, account access, third-party tool compatibility, search indexing, SEO rankings, or AI citation performance.

## Recheck, 2026-11-26

Fetched the same day, from the server-rendered pages, and not by running an installer or signing in:

- [安装部署](https://work.docs.baizhi.cloud/node/01a14442-25b2-7c57-80f6-9436f2f5387d), page `updated_at` 2026-11-24. Linux amd64 or arm64, root, at least 1 core, at least 1 GB of memory, at least 15 GB free disk. Network row: port 443 with a default self-signed certificate; automatic domain certificates need public 80 and 443. The published online command is a `bash -c` one-liner with `curl -fsSL`, which runs the script immediately and keeps TLS verification. The finished screen is described as listing the access address, administrator account, and a random password.
- [安装与登录问题](https://work.docs.baizhi.cloud/node/01a1443e-a1e4-7f37-84a0-0c78fb01686c), `updated_at` 2026-11-26. A new install defaults to self-signed HTTPS on 80 and 443. Ports 8080 and 8443 are Compose fallbacks that an older instance may still use. A pull that stops with no space left on device should have at least 15 GB free. The online package is described as about 4 MB and can change by version. The earlier 7 to 8 GB image-set figure is not on this page.
- [本机部署的整机选型](https://work.docs.baizhi.cloud/node/01a216b9-eec1-7d42-a924-410c28f56aaf), `updated_at` 2026-11-26. Capacity fit, not a speed test. External-API servers are not sized by the video-memory rules. The count is concurrent tasks on one machine, not team headcount.
- [服务器资源需求](https://work.docs.baizhi.cloud/node/01a21729-cb65-74f1-b5d5-4618fd87cabf), `updated_at` 2026-11-26. Headcount table for one centralized Linux server. The minimum column is for a stable headcount without a knowledge base. Storage figures are the page's office estimate.
- [知识库创建与使用](https://work.docs.baizhi.cloud/node/01a1f6ec-ffc8-7c1b-a91e-48f59f53341c), `updated_at` 2026-11-24. Member path: reuse an existing base, create a personal one for Markdown and TXT, learn before chat can retrieve, share as read-only or read-write, and treat delete as removing the whole base.
- [chaitin/MonkeyCode README](https://github.com/chaitin/MonkeyCode/blob/main/README.md), raw file fetched the same day. Still says 1 core and 1 GB, with no disk figure, and the install one-liner still passes `curl -k`. Android and Linux ARM64 are still marked forthcoming on that README. The homepage client list was not fetched again in this pass.

No package was installed, and no knowledge base was created.

## Editorial choices

- English is the international default, with Chinese and Spanish help content.
- Use independently written task examples and review checklists rather than copied official marketing copy.
- Keep the community identity visible and direct product issues to upstream.
- Keep code names, URLs, and environment variables stable across translations.
- Treat AI output as something to inspect, especially numbers, generated code, and consequential decisions.
- Do not fabricate community membership, events, endorsements, downloads, rankings, or product support guarantees.

## Recheck, 2026-12-24

Checked on 2026-12-24 (UTC+8) without running any installer, container or deployment on a server.

- Upstream repository rename: `https://github.com/chaitin/MonkeyCode` is now `https://github.com/chaitin/MonkeyAI` (GitHub API and page checks returned HTTP 200; `git ls-remote https://github.com/chaitin/MonkeyAI.git HEAD` returned `1d8dbd235e01ef6f104b84e7345224729c8773da` through the configured proxy). License in repository metadata is AGPL-3.0. `site.config.json` `upstream`, the About page upstream label in `scripts/build.mjs`, homepage FAQ answers 1 and 2 in `src/i18n.mjs`, and GitHub source links across guide `sourceUrls` arrays were moved to `chaitin/MonkeyAI`. No `github.com/chaitin/MonkeyCode` URLs remain in guide data; the site visitor `/issues` link now resolves to `https://github.com/chaitin/MonkeyAI/issues` (HTTP 200).
- Current README (`https://raw.githubusercontent.com/chaitin/MonkeyAI/main/README.md`, HTTP 200; latest GitHub release tag still `v26072801`, while feature changelog nodes run to `v20261223` on the docs site): positions MonkeyAI as "An open-source AI workspace for teams, with enterprise-grade administration" spanning office, coding and design. Self-hosting still lists Linux x64/ARM64 at 1 CPU core and 1 GB RAM as a light start and now explicitly recommends at least 15 GB free disk space. The README install one-liner still uses `curl -kfsSL`, while the installation tutorial writes `curl -fsSL` without `-k` and also states >= 15 GB disk, Docker Compose >= 2.20, root execution and default HTTPS 443 with HTTP 80 redirecting to `MONKEYAI_PUBLIC_URL`.
- README `Download the client` now contains only a link to `https://work.baizhi.cloud/en/#clients` (no embedded OS table and no per-platform coming-soon labels). Official homepage (`https://work.baizhi.cloud/` and `/en/`, both HTTP 200) shows 13 client cards; Range `bytes=0-0` probes on all 9 binary package URLs returned HTTP 206 with total sizes: Android APK 46,414,083 bytes (Last-Modified Fri, 18 Dec 2026 20:06:18 GMT), Windows x64 341,386,408, Win7 x64 274,891,912, macOS ARM64 dmg 369,340,955, macOS x64 dmg 380,649,543, Linux x64 AppImage 375,137,721, Linux x64 deb 352,114,664, Linux ARM64 AppImage 373,012,442, Linux ARM64 deb 341,796,172 (desktop Last-Modified Wed, 23 Dec 2026 09:05:10-11 GMT). UOS links the Linux x64 AppImage; Kylin has empty `href` and points to the Kylin app market; HarmonyOS phone and desktop have empty `href` and remain labeled 敬请期待. The English homepage iOS link to the US App Store redirected to `https://apps.apple.com/cn/iphone/today`; China App Store `https://apps.apple.com/cn/app/id6829699295` returned HTTP 200 for 百智办公平台 version 26.1219.1, 43.9 MB, free, 13+, developer 北京长亭科技有限公司, iOS 16.6+, macOS 13.5+ on Apple M1+ (labeled designed for iPhone and not verified for macOS), 8 languages (`简体中文和另外7种`).
- Installation FAQ (`https://work.docs.baizhi.cloud/node/01a1443e-a1e4-7f37-84a0-0c78fb01686c`, HTTP 200): new installs default to ports 80 and 443 with 8080/8443 as Compose fallback ports; `curl` to registry `/v2/` returning 401 is normal; `no matching manifest` is described as a transient incomplete registry index issue; non-empty directories are installer-managed only with `.monkeyai.json`; `monkeyai-migrate` `Exited (0)` is normal; service certificate is pre-issued by 百智办公 CA rather than per-IP, and `.env` changes apply via `docker compose --env-file .env up -d`. The FAQ still lists `docker system prune -af` (with explicit host-wide warnings) alongside targeted prune commands. Compared with the 2026-11-10 read, this page no longer contains the `MONKEYAI_INITIAL_ADMIN_PASSWORD` section, the `docker exec ... reset` password recovery command, or the login HTTP 200/401/404/502 status table; guide `install-with-official-installer` and its code block were rewritten to say so explicitly and follow the current member-management password reset flow (16-character random password shown once, sessions/OAuth tokens/codes revoked). New device authorization section (「授权码未能兑换」 troubleshooting) was also documented.
- Member management (`01a1535f-29ce-79bb-a998-ab4d2f40c00b`), team resources (`01a1535f-664a-78a5-a317-3e4a5a4c6cb7`) and personal knowledge base (`01a1f6ec-ffc8-7c1b-a91e-48f59f53341c`) pages (all HTTP 200): default 10 free seats (license required above, subject to deployment authorization); admin role separate from groups and an admin cannot demote or disable self; disable takes effect immediately; personal knowledge base page still names Markdown and TXT and hybrid vector + full-text retrieval, and links admin system knowledge base instructions to team resources (text/file upload with embedding model learning plus resource-pack import). Remote control and standalone runtime page (`01a16771-ca0b-7c85-b168-649eb1fea408`, HTTP 200) documents Open device into remote window (ordinary tasks yes, design task creation not yet supported), offline hosts greyed out, and Linux standalone Runtime install under Settings > Device > 独立运行 with non-root user permissions recommended. Sizing pages (`01a216b9` and `01a21729`, both HTTP 200): 90 percent usable VRAM budgeting, KV cache with context and concurrent tasks, unified memory pools, index size about 2x raw vectors; headcount table rows unchanged from our table (free tier corresponds to README Free plan $0 up to 10 seats; session archiving policy can reduce storage further).
- Six guides were substantively re-read against those 2026-12-24 pages and had `reviewed` bumped to `2026-12-24`: `getting-started`, `self-hosting`, `install-with-official-installer`, `use-a-knowledge-base`, `choose-a-monkeyai-client`, `account-and-device-settings`. Every `sourceUrls` URL on these six guides was verified HTTP 200 on 2026-12-24 (for `choose-a-monkeyai-client`, raw multi-hundred-megabyte package binary links were replaced in `sourceUrls` by official download landing pages and official docs nodes, which are verified HTTP 200, while byte sizes remain documented from our HTTP 206 probes).
- Fourteen other guides referenced `MonkeyCode` in `sourceUrls` or prose and had only repository slug/link references updated (not `reviewed`, which stays at their prior dates because their full bodies were not re-audited today):
  - 13 guides had `github.com/chaitin/MonkeyCode` only in `sourceUrls`: `ai-workflows`, `models-and-mcp`, `workspace-permissions-and-mcp-safety`, `choosing-models-for-code-and-documents`, `choosing-an-ai-model`, `backup-and-upgrade-self-hosted-monkeyai`, `configure-team-model`, `mcp-team-connector-setup`, `mcp-connector-troubleshooting`, `long-documents-and-spreadsheets`, `team-collaboration-and-audit-trail`, `resume-and-reapprove`, `export-and-retain-deliverables`. Their `en`/`zh`/`es` section objects and `reviewed` dates are unchanged from HEAD.
  - 2 guides also had repository-name references outside `sourceUrls`: `contributing` (slug in `s0.paragraphs[1]`, `MonkeyCode` to `MonkeyAI` in `s3.paragraphs[0]`, plus `sourceUrls`; `s0.paragraphs[0]` left byte-identical per community rule assertions; `reviewed` unchanged at `2026-11-12`) and `install-from-source-docker-compose` (`s0.code` clone/cd lines updated to `chaitin/MonkeyAI`, `git checkout 0d525d063d54efe2788c2b7e4c29980d0b82c17e` kept, rename note appended to `s0.paragraphs[0]`, and `sourceUrls` updated; `reviewed` unchanged at `2026-11-10`).
  - Remaining 17 guides of 37 never contained `MonkeyCode` and are unchanged.
- Models and tools: 9 of 10 model families were re-checked on official docs/pricing pages and set to `reviewed: 2026-12-24` (Gemini flagship now Gemini 4 Carbon with Argon shut down 2026-12-15; Qwen complex reasoning `qwen4-max`; DeepSeek flash underlying `DeepSeek-V4.1-Flash-1214` plus in-model search billing change; Mistral `Mistral Vibe` formerly Le Chat, Large 4 GA and Public Preview 5 Nano/5 Flash; GLM flagship `GLM-5.4`; Grok 4.7 with 500k context; Claude Fable 5.2 / Opus 5.6 / Sonnet 5.6 / Haiku 5.5 plus Mythos 5.2 restricted access; Kimi K3.2 Flash announced but requiring sales contact to enable, k2.x retiring for new users; OpenAI checked and consistent with GPT-6.3 Astra line). `llama` kept `reviewed: '2026-11-10'` because `dev.meta.ai` returned HTTP 403 on this check (Hugging Face catalog still shows Llama-4 Scout/Maverick) and its entry was left untouched. Of 14 tools, 5 were verified and set to `reviewed: 2026-12-24` (`ollama`, `adobe-firefly`, `localai`, `notebooklm`, `orkas`); `perplexity` (`perplexity.ai/hub` HTTP 403) and `blender` (main page still says 5.3, but its LTS citation page returned HTTP 403) kept their prior `reviewed` dates, and the remaining 7 (`chatgpt`, `claude`, `gemini`, `cursor`, `github-copilot`, `comfyui`, `hugging-face`) were not sentence-by-sentence deep-audited so their `reviewed` dates were also left unchanged.
