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

## Recheck, 2026-12-03

Read from the server-rendered pages, without signing in or installing:

- [其他常见问题](https://work.docs.baizhi.cloud/node/01a161a6-a508-7b4d-9178-693e8effcc22), node `updated_at` 2026-11-26. Product scope, non-programmer use, shared resources, private-deployment data boundary, open source, free and paid edition differences, how to start, and the install baseline of Linux amd64 or arm64, root, at least 1 core, 1 GB of memory, and 15 GB of free disk. The page says the free edition allows at most 10 team seats and that exceeding that allowance requires importing a license. It does not print a currency price. It points price questions to https://baizhi.cloud/consult.
- [百智办公介绍](https://work.docs.baizhi.cloud/node/01a14440-f426-72fc-82fd-417386794cec), node `updated_at` 2026-11-25. The plan section states the same 10-seat free allowance, and says the free edition does not include a cloud computer or technical support while the paid edition does, with a larger set of built-in content. Seat counts for the paid edition are left to consultation. The page also shows a comparison grid against other products. That grid was not copied.
- `https://github.com/chaitin/MonkeyCode` returned HTTP 301 to `https://github.com/chaitin/MonkeyAI`. The LICENSE file at `https://raw.githubusercontent.com/chaitin/MonkeyAI/main/LICENSE` opened with the GNU Affero General Public License, version 3. The raw file at the old MonkeyCode path also returned that license text with HTTP 200.

The community page `docs/what-is-monkeyai` records those statements. It does not copy the competitor grid or a price.

## Recheck, 2026-12-04

### Editions, clients and self-hosting

- The [edition table](https://work.baizhi.cloud/#pricing) lists the free edition at CNY 0 for up to ten team seats. A team needing a cloud computer, custom branding, agent hosting, automatic publication or vendor support is directed to the paid edition. The table also distinguishes the sets of built-in AI resources. The paid fee, contracted seats, cloud computer allowance and supported publication destinations are unknown from these pages. The [consultation form](https://baizhi.cloud/consult) has a MonkeyAI product option.
- The [product homepage](https://work.baizhi.cloud/#clients) distinguishes browsing the demo console from connecting a client to the demo or team server. The [desktop project guide](https://work.docs.baizhi.cloud/node/01a1535d-b62c-7059-a3c8-d02f6419e658) describes the local working folder and generated files. The [upstream README](https://raw.githubusercontent.com/chaitin/MonkeyCode/main/README.md) and [product FAQ](https://work.docs.baizhi.cloud/node/01a161a6-a508-7b4d-9178-693e8effcc22) describe control of team data on a self-hosted server and the content that can go to a configured model or tool. The fee for processing one report is unknown. The [China App Store listing](https://apps.apple.com/cn/app/id6829699295) describes taking over a desktop session from an iPhone. The platform download table retains its 2026-11-26 observation date.
- The [repository](https://github.com/chaitin/MonkeyAI) links the [AGPL-3.0 license](https://github.com/chaitin/MonkeyAI/blob/main/LICENSE). Section 2 permits running the unmodified program. Section 13 requires anyone running a modified version that users interact with remotely to prominently offer them free access to that version’s corresponding source over the network. The product FAQ separately describes importing a product license for seats above the free allowance.

### Installation

- The [installation guide](https://work.docs.baizhi.cloud/node/01a14442-25b2-7c57-80f6-9436f2f5387d), [troubleshooting guide](https://work.docs.baizhi.cloud/node/01a1443e-a1e4-7f37-84a0-0c78fb01686c) and [login guide](https://work.docs.baizhi.cloud/node/01a23adc-53fb-73a0-9335-74a85880d052) carry 2026-12-03 updates. Their article bodies describe the Docker Compose 2.20 minimum, online registry access, what the offline bundle contains, private network access, and how the configured HTTPS address and certificate affect sign-in.
- Fresh installations display the initial administrator credentials at completion and omit that password from the environment file. The login guide documents an interactive host-side reset that invalidates the administrator’s existing sessions. The [bootstrap script](https://release.monkeycode-ai.com/public/monkeyai-install.sh) was inspected as text for its release selection, checksum and preflight instructions. The [installation evidence record](research/install.json) preserves the prior observations alongside this recheck.

### Directory tools

- The [Ollama local FAQ](https://docs.ollama.com/faq) explains the local API, memory use, processor inspection and how to disable cloud features. The [pricing page](https://ollama.com/pricing) distinguishes running on your own hardware from metered cloud inference. The [repository license](https://github.com/ollama/ollama/blob/main/LICENSE) covers the Ollama software.
- The [LocalAI quickstart](https://localai.io/docs/start/quickstart/) describes installing a model, trying it in the web interface and calling the API with its installed name. It covers CPU use, hardware-specific GPU images and authentication before exposing the service. The [MIT license](https://github.com/mudler/LocalAI/blob/master/LICENSE) permits using the software without a license fee. Actual hardware, storage and energy costs depend on the installation.

These were document and source reads. No product was installed, no quote was requested, and no service throughput or model bill was measured.

## Round 2 recheck, 2026-12-04 (Asia/Shanghai)

### Inventory and page selection

The site has 32 guide families and 14 tool details. Setting aside the first-round guides, the two local model tools and the product FAQ left 28 guides and 12 tools to review. The six scenario guides already had worked examples, output checks and cost sections. Several client guides explained individual controls but gave little help choosing a workspace, checking the resulting file or accounting for a real task. The demo guide also relied on an article that now describes team sign-in. The models-and-MCP guide gave no worked example of when an external lookup is necessary, and the account FAQ covered resets without explaining the charges that precede them.

All 12 remaining tool cards lacked an explicit cost field. The creative directory offered a concrete comparison for someone making a poster. ComfyUI can run a workflow on local hardware or in Comfy Cloud, while Firefly users choose a hosted model with its own output count and credit charge. Other candidates included conversational assistants with generic account-limit caveats and NotebookLM, whose entry directs readers elsewhere for source limits.

### Demo, desktop projects and browser access

- The [product site](https://work.baizhi.cloud/), [upstream demo instructions](https://github.com/chaitin/MonkeyAI/blob/d73ea25c04e0bed220ff890f440bf8362398ca56/README.md#try-the-demo) and [product introduction](https://work.docs.baizhi.cloud/node/01a14440-f426-72fc-82fd-417386794cec) describe two entry points. The browser admin console shows resources, permissions and usage. A member signs in to the configured demo server from the client with an emailed code. The [client guide](https://work.docs.baizhi.cloud/node/01a1682b-5ba3-71a3-a5f0-33b394c5ba2c) now describes a team-issued account and team server address. The [product FAQ](https://work.docs.baizhi.cloud/node/01a161a6-a508-7b4d-9178-693e8effcc22) cautions against estimating production usage from the demo allowance. The fixed demo grant, refresh interval, retention period and cash price for the sample CSV task remain unknown.
- The [project guide](https://work.docs.baizhi.cloud/node/01a1535d-b62c-7059-a3c8-d02f6419e658) explains where the client writes files. The [release notes](https://work.docs.baizhi.cloud/node/01a1443f-50c0-7147-9b6e-a90e7ebea26d) distinguish all workspace files from changes in a conversation in v20261110. A new conversation keeps the current project in v20261114. The [browser guide](https://work.docs.baizhi.cloud/node/01a1535e-ce5b-778c-8fcc-069a0874159e) distinguishes a local preview from using the extension in a signed-in Chrome or Edge session. The extension grants access per conversation and a page can be occupied by only one conversation at a time. A maximum session count per member and flat session or browser-task fees remain unknown.

### Model selection, connectors and credits

- The [member knowledge-base guide](https://work.docs.baizhi.cloud/node/01a1f6ec-ffc8-7c1b-a91e-48f59f53341c) supplied the November observation about Markdown and TXT. The [v20261201 release notes](https://work.docs.baizhi.cloud/node/01a1443f-50c0-7147-9b6e-a90e7ebea26d) add PDF, Office and image imports, original downloads and imports from the workspace. At revision `1c519dd7`, the [web importer](https://raw.githubusercontent.com/chaitin/MonkeyAI/1c519dd74bd790bde9ce1c561c6760c425aea3ce/monkeyai/web/src/lib/kb-file-import.ts) caps supported text files at 16 MiB each and PDF, DOCX, XLSX, PPTX, JPEG, PNG and WebP at 100 MiB each. The [file parsing design](https://raw.githubusercontent.com/chaitin/MonkeyAI/1c519dd74bd790bde9ce1c561c6760c425aea3ce/monkeyai/design/knowledge-base-file-parsing.md) describes read-only extracted text and conversion of legacy Office formats. The [model design](https://raw.githubusercontent.com/chaitin/MonkeyAI/1c519dd74bd790bde9ce1c561c6760c425aea3ce/monkeyai/design/knowledge-base-models.md) distinguishes vision-provider calls from internal credits and documents a possible second provider charge on manual retry. The actual fee per image and total storage allowance per base remain unknown.
- The [model guide](https://work.docs.baizhi.cloud/node/01a1535d-e514-7636-9590-97f1c85d1f19) says a shared personal model's upstream charges stay with its provider account. The [connector guide](https://work.docs.baizhi.cloud/node/01a1535e-8e6f-73e0-9d77-f8b4e4ec4ac5) distinguishes unauthenticated, administrator-supplied and individual credentials. A connection test discovers available tools. The member still has to save the settings and use a credential that can read the requested record. The delivery-status lookup in the guide is a worked example.
- The [administrator billing guide](https://work.docs.baizhi.cloud/node/01a1535f-91b0-7585-beb0-c56f268c7997) distinguishes internal charging disabled, local credit charging and Baizhi Cloud-linked billing for models and tools. Teams can set three token rates, a model multiplier and a charge per tool call. The [team resource guide](https://work.docs.baizhi.cloud/node/01a1535f-664a-78a5-a317-3e4a5a4c6cb7) confirms that an upstream account can still incur charges. The [member FAQ](https://work.docs.baizhi.cloud/node/01a15361-2b73-7c79-8e64-a533a648648e) explains how to find a charge or refund by transaction ID and time. The cash cost of one summary or order lookup remains unknown.

### Creative tools

- The [ComfyUI tutorial](https://docs.comfy.org/tutorials/basic/text-to-image) and [repository](https://github.com/Comfy-Org/ComfyUI) describe restoring an image's workflow, selecting a checkpoint and running the graph. The project publishes its [software license](https://github.com/Comfy-Org/ComfyUI/blob/master/LICENSE). The [Comfy Cloud plans](https://comfy.org/pricing/) offered new Google sign-ups five free runs of up to ten minutes each. Paid cloud use meters active execution. A local workflow can also call paid Partner Nodes. The local electricity cost per image remains unknown.
- The [Firefly app](https://firefly.adobe.com/) and [image guide](https://helpx.adobe.com/firefly/web/work-with-images/generate-images/generate-images-from-text-descriptions.html) distinguish composition and style references. Firefly Image 4 returns four variations per generation and Image 4 Ultra returns one. The [plan comparison](https://www.adobe.com/products/firefly/plans.html) lists 2,000 monthly generative credits on the individual Standard plan. The [credit FAQ](https://helpx.adobe.com/creative-cloud/apps/generative-ai/generative-credits-faq.html) lists 20 credits per Image 4 Ultra generation. The exact daily count of free generations remains unknown.

The [MonkeyAI edition table](https://work.baizhi.cloud/#pricing) and [consultation page](https://baizhi.cloud/consult) still direct teams to request a quote. The paid fee, contracted seat count, cloud computer allowance and publication destinations remain unknown. The examples above were checked against public documentation. No account was used to run a task or measure a bill.

## Editorial choices

- English is the international default, with Chinese and Spanish help content.
- Use independently written task examples and review checklists rather than copied official marketing copy.
- Keep the community identity visible and direct product issues to upstream.
- Keep code names, URLs, and environment variables stable across translations.
- Treat AI output as something to inspect, especially numbers, generated code, and consequential decisions.
- Do not fabricate community membership, events, endorsements, downloads, rankings, or product support guarantees.
