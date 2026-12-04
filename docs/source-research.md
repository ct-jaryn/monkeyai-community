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

## Round 3 recheck, 2026-12-04 (Asia/Shanghai)

The ten tool cards that still had no cost field were read against the vendor pages below. No account was used to send a prompt, run a render or measure a bill. Figures are the ones printed on those pages. A missing number is left unknown.

### Assistants

- The [Claude pricing page](https://claude.com/pricing) lists Free at $0, Pro at $20 a month or $17 a month when $200 is billed annually, Max at $100 a month with 5× Pro usage every five hours and every week, and Ultra at $200 a month with 10× Pro weekly usage and no five-hour limit for verified accounts. Prices exclude tax. The [usage article](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work) says paid plans share one pool across claude.ai, Claude Desktop and Claude Code, with a session that resets five hours after the first message and a weekly reset. It says there is no fixed message count. The comparison table lists up to five projects on Free. The cash cost of one conversation remains unknown.
- The [Plus article](https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus) lists Plus at $20 a month, billed monthly, with no annual plan, and says message caps can vary. API use is separate. The [Pro article](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers) lists Pro 100, Pro 200 and Pro 500 at $100, $200 and $500 a month. It does not print a fixed message count. The cash cost of one coding chat remains unknown.
- The [Gemini limits article](https://support.google.com/gemini/answer/16275805?hl=en) lists a 32,000-token context window without a Google AI plan, 128,000 on Plus and 1 million on Pro and Ultra. Allowances refresh every five hours until a weekly cap. Plus is 2× the free allowance, Pro is 4×, and Ultra is 5× or 20× the Pro allowance. The [Google One comparison](https://one.google.com/about/google-ai-plans/) lists those plans at $4.99, $19.99, $99.99 and $199.99 a month. The cash cost of one prompt remains unknown.

### Coding tools

- The [Cursor models page](https://cursor.com/docs/models-and-pricing) lists Free at $0, Plus at $8 a month, Premium at $30 with 4× Plus usage, Super at $100 with 15× and Ultra at $200 with 50×. Annual prices are $80, $300, $1,000 and $2,000, excluding tax. Included Cursor-model usage is one weekly pool shared with Grok. Third-party models on Premium and above are billed from the first request at API list price. Beyond the pool, that page lists Grok 4.7 at $2 per million input tokens and $6 per million output tokens. Older Pro, Pro+ and Ultra subscriptions keep two monthly pools. The cash price of one Agent task inside the weekly pool remains unknown.
- The [Copilot plans page](https://docs.github.com/en/copilot/get-started/plans) and the [individual billing page](https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing) list Pro at $10 a month with 1,000 base credits, a 500-credit flex allotment and 1,500 in total; Pro+ at $39 with 3,900, 3,100 and 7,000; and Max at $100 with 10,000, 10,000 and 20,000. One credit equals $0.01. Base credits stay tied to the price. The flex allotment can change. Copilot Free includes 2,000 completions a month. Paid completions are not billed in credits. Business is $19 per seat, with 1,900 credits per user in a shared pool. The credit cost of one review remains unknown.

### Creative and research tools

- The [Blender requirements page](https://www.blender.org/download/requirements/) lists a minimum of 8 GB of memory and 4 cores, and on Windows and Linux a GPU with 2 GB of video memory, OpenGL 4.3 and Vulkan 1.3. Recommended figures are 32 GB, 8 cores and 8 GB of video memory. Blender 5.0 and later need Apple Silicon and macOS 13 or newer. Blender 4.5 LTS is the last Intel Mac release. The project charges no license or per-render fee. Electricity for one render remains unknown.
- The [Gemini Notebook plans page](https://support.google.com/gemininotebook/answer/16213268?hl=en) lists 100 notebooks and 50 non-note sources without an AI plan, 200 and 100 on Plus, 500 and 300 on Pro, 500 and 500 on Ultra 20 TB, and 500 and 600 on Ultra 30 TB. The free column lists 500 note sources per notebook. The paid note-source cells were not all readable, so they are not copied. The [source article](https://support.google.com/gemininotebook/answer/16215270?hl=en) caps a source at 500,000 words or 200 MB, Slides at 100 slides and Sheets at about 100,000 tokens. Sharing does not raise another person’s cap. The cash cost of one grounded answer remains unknown.
- The [Hub rate-limits page](https://huggingface.co/docs/hub/rate-limits) dates its table to September 2025 and lists a signed-in free account at 1,000 API requests, 5,000 resolver requests and 200 page requests per five minutes. Anonymous figures are 500, 3,000 and 100, and both free and anonymous rows can change. The [inference pricing page](https://huggingface.co/docs/inference-providers/pricing) gives free accounts no included credits and PRO accounts $2 a month. The [billing page](https://huggingface.co/docs/hub/billing) prices private storage above the included 1 TB from $18 per TB a month and says paid compute stops at a $0 credit balance unless the organization is billed through a cloud marketplace. The PRO subscription fee was not printed on those two pages. The CPU Basic Space price on the pricing page is free. The dollar cost of one model call depends on the provider and was not a single Hub-wide rate.
- The [Orkas pricing page](https://orkas.ai/pricing/) lists 500 lifetime welcome credits, estimates 1,000 credits as 70 to 350 task chats, 2,000 web searches or 76 images, and lists web search at about 0.5 credits per search. It does not estimate the 500-credit grant separately. Monthly credits are chosen from 0 to 50,000, refresh at renewal and do not roll over. Free collaboration is 5 projects, 5 members and 100 MB. Lite, Pro and Max list 50 projects and 50 members, with 1 GB, 5 GB and 10 GB. The [README](https://github.com/Orkas-AI/Orkas) lists paid plans from $11.99 a month and says own-key calls are billed by the provider with no Orkas markup. The README and the pricing page did not agree on a published-app cap, so that cap is not stated. The cash price of one report remains unknown.
- The Perplexity app pricing page and help center returned a Cloudflare challenge, so the app subscription price and the free-plan search allowance were not read. The [API pricing page](https://docs.perplexity.ai/docs/getting-started/pricing) is a separate bill. It lists one successful standard Search API request at $0.005, or $0.001 with Fast Search, including up to five queries. A standard Agent API web search is $0.0025 per invocation, plus model token rates.

## Round 4 recheck, 2026-12-04 (Asia/Shanghai)

The model comparison listed a starting task and a generic check, and the selection guide told readers to look up pricing without a figure. The ten family profiles now record the starting model and the rate or license printed on the vendor page read this day. No account was used to send a prompt or measure a bill. A missing number stays unknown. The ten tool-card cost sections from round 3 were not rewritten.

- The [OpenAI latest-model guide](https://developers.openai.com/api/docs/guides/latest-model) says to use GPT-6.2 Astra for the most demanding tasks and GPT-6.2 Sol for complex work at a lower rate. The [pricing page](https://developers.openai.com/api/docs/pricing) lists standard rates at or under 272K input tokens of $8 / $40 per million tokens for `gpt-6.2-astra` and $2 / $10 for `gpt-6.2-sol`. Above 272K those rates are $16 / $60 and $4 / $15. The cash cost of one task was not printed.
- The [Claude model overview](https://platform.claude.com/docs/en/models/overview) says to start with Claude Opus 5.5 for most workloads and Claude Fable 5.2 when Opus 5.5 at a higher effort still falls short. It lists `claude-opus-5-5` at $4 / $20 per million tokens, `claude-fable-5-2` at $8 / $40, and `claude-haiku-5-5` from $0.10 / $0.50, rising to $0.50 / $2.50 above 100,000 prompt tokens. The [pricing page](https://platform.claude.com/docs/en/about-claude/pricing) prints the same base rates. The cash cost of one document was not printed.
- The [Gemini API pricing page](https://ai.google.dev/gemini-api/docs/pricing) lists `gemini-4-hydrogen` at no charge on the free tier and $1.50 / $7.50 on the paid tier. `gemini-4-carbon` is $4 / $20 and is not on the free tier. `gemini-4-argon` is deprecated and, from 15 December 2026, routes to Carbon at Carbon rates. The cash cost of one prompt was not printed.
- The [DeepSeek pricing page](https://api-docs.deepseek.com/quick_start/pricing) says peak hours double the off-peak cache-miss rate. `deepseek-flash` accepts images and is $0.15 / $0.60 off-peak. `deepseek-v4-pro` does not accept images and is $0.66 / $1.98 off-peak. Peak hours are 01:00–04:00 and 06:00–10:00 UTC, Monday to Friday, excluding Chinese public holidays. Search and Fetch remain $0.75 per 1,000 successful requests. The cash cost of one chat was not printed.
- The [Model Studio recommended-models page](https://www.alibabacloud.com/help/en/model-studio/models), updated 2026-12-02, labels `qwen4-max` for complex reasoning and coding, `qwen3.7-plus` for balance, and `qwen3.8-flash` for fast, lower-cost use. The [pricing page](https://www.alibabacloud.com/help/en/model-studio/model-pricing) lists Singapore at $1.50 / $4.50 and $0.15 / $0.47. The China (Beijing) table lists the same two IDs at $1.413 / $4.24 and $0.113 / $0.382. The Singapore list for `qwen3.7-plus` up to 256K tokens is $0.40 / $1.60 and is marked 20% off; the discounted unit price was not printed. The cash cost of one call was not printed.
- The [Llama 4 Scout card](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct) grants a royalty-free license to use and modify the weights, and requires a separate Meta license only above 700 million monthly active users. Scout is the 16-expert release with a 10 million token context; Maverick is the 128-expert release with 1 million. No token price was printed. The cost of running one prompt was unknown.
- The [Mistral pricing page](https://docs.mistral.ai/inference/pricing) lists Mistral Small 4 at $0.15 / $0.60 and Mistral Large 4 at $0.70 / $2.10, with cached input at $0.07. The [catalog](https://docs.mistral.ai/getting-started/models) calls Mistral Large 4 the most capable coding model. OCR 4.1 is $4 per 1,000 pages. A separate EU unit price was not printed. The cash cost of one chat was not printed.
- The [xAI models page](https://docs.x.ai/developers/models) says to use Grok 4.7 for code and chat. Under 200,000 prompt tokens, `grok-4.7` is $2 per million input tokens, $0.50 cached, and $6 per million output tokens. At or above 200,000 tokens the whole request is $4, $1 and $12. `grok-imagine-image-2.0` is $0.04 per image. The cash cost of one coding task was not printed.
- The [Kimi pricing page](https://platform.kimi.ai/docs/pricing) lists `kimi-k3.1-pro` at $2 / $10 with a 1,048,576-token context, and `kimi-k3` at $3 / $15. K2 models are closed to accounts registered after 31 October 2026 and are planned to retire by the end of December 2026. File APIs were temporarily free. Prices exclude tax. The cash cost of one call was not printed.
- The [Z.ai quick start](https://docs.z.ai/guides/overview/quick-start) names GLM-5.4 as the latest flagship and GLM-5.3-Flash as the multimodal coding model, and lists a coding plan from $18 a month. The [pricing page](https://docs.z.ai/guides/overview/pricing) lists GLM-5.4 at $1.40 / $4.40 and GLM-5.3-Flash at $0.15 / $0.50. Web search is $0.01 per use. The cash cost of one API task was not printed.

## Round 5 recheck, 2026-12-04 (Asia/Shanghai)

The About page still opened with the slogan “Made for the curious” and a restatement of the community name. It did not say whether a team could start without a fee, or what the repository license required. The model-family rates from round 4 were not rewritten. No account was used, no quote was requested, and the competitor grid on the product homepage was not copied.

- The [Chinese edition table](https://work.baizhi.cloud/#pricing) marks the free edition ¥0 for at most 10 seats. It does not include a cloud computer, custom branding, an agent hosting platform, automatic publication, or technical support, and it includes a basic set of AI resources (基础资源). The paid column says 咨询购买 and prints no fee or seat count.
- The [English edition table](https://work.baizhi.cloud/en/#pricing) marks the free plan $0 with the same 10-seat limit and the same exclusions. It calls the included AI resources a basic selection and the paid column Contact sales. Neither table prints a paid amount. The community page spells the Chinese figure as 0 yuan, matching ¥0, and keeps the English figure as $0. The two amounts were not converted into each other.
- The [consultation form](https://baizhi.cloud/consult) lists 百智办公 - MonkeyAI as a product option and does not print an edition fee. Its footer names 北京长亭科技有限公司. A banner on that page offers 1,000 yuan of compute subsidy (1000 元算力补贴) under 企业专享 for 长亭百智云. That banner is not in the MonkeyAI edition table.
- `https://github.com/chaitin/MonkeyCode` returned HTTP 301 to `https://github.com/chaitin/MonkeyAI`. The repository API named the license AGPL-3.0. The [LICENSE file](https://github.com/chaitin/MonkeyAI/blob/main/LICENSE) opened with the GNU Affero General Public License, version 3. Section 2 permits running the unmodified program. Section 13 requires a modified version that users reach over a network to offer them the corresponding source at no charge.

## Round 6 recheck, 2026-12-04 (Asia/Shanghai)

The guides index still opened with “MonkeyAI setup and help guides” and the label “MONKEYAI COMMUNITY DOCUMENTATION”. A reader could not tell whether to open the demo, connect to a server the team already runs, or install one. The free-edition table and the model-family rates were not rewritten. No account was used, no quote was requested, and the competitor grid was not copied.

- The [product introduction](https://work.docs.baizhi.cloud/node/01a14440-f426-72fc-82fd-417386794cec), also served at the docs home, still has `updated_at` 2026-11-25. Its “现在就可以开始” section says to open the product homepage before deploying, to install and then finish quick configuration when hosting, or to download a client and connect when the team already has a server. The try-first link is https://work.baizhi.cloud, not the admin host. The older getting-started section URL `01a14440-770b-76fc-894d-028d7a10544b` returned a 404.
- The [Chinese homepage](https://work.baizhi.cloud/) FAQ says 在线体验 offers two choices: download a client and connect to the demo server, or open the demo admin console in the browser. Its own-server sentence points at the help docs and then a published client. The Web control labeled 浏览器中打开 goes to https://demo.work.baizhi.cloud/. The page passes the admin demo as https://admin.demo.work.baizhi.cloud/.
- The [English homepage](https://work.baizhi.cloud/en/) says to explore the admin demo in the browser, or to choose Try the demo, install the app and connect it to the demo server. Self-hosting on that page points at https://github.com/chaitin/MonkeyAI#self-host-monkeyai and then the download area. The Web portal goes to https://demo.work.baizhi.cloud/?lang=en-US. The page passes the admin demo as https://admin.demo.work.baizhi.cloud/?lang=en-US.
- The homepage demo dialog script linked that day shows the app server as https://demo.work.baizhi.cloud/ and says to sign in with an email code. The admin steps use the page’s admin address and print the account admin@baizhi.cloud with the password work.baizhi.cloud. That password is the admin demo in the browser. It is not the app login.
- The [install page](https://work.docs.baizhi.cloud/node/01a14442-25b2-7c57-80f6-9436f2f5387d), `updated_at` 2026-12-03, says to install on Linux online or offline, set the directory and access address, open the address the terminal prints, and then do quick configuration. [Quick configuration](https://work.docs.baizhi.cloud/node/01a14442-b75a-7354-8584-2d4b28175332), `updated_at` 2026-12-03, says to sign in to the admin console, add members, and prepare one usable model before members use a client. Neither page prints a paid fee.

## Round 7 recheck, 2026-12-04 (Asia/Shanghai)

The model index still opened with “Explore AI model families” and the label “KNOW THE ENGINE. CHOOSE YOUR DIRECTION.” A reader could not tell whether to open Llama and run the weights, call a hosted API, or pick a DeepSeek model that accepts an image. The free-edition table, the guide choice, and the rates already printed on the family profiles were not rewritten. No account was used, and no quote was requested.

- The [Llama 4 Scout card](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct) still grants a royalty-free license to use and modify the weights, and requires a separate Meta license only above 700 million monthly active users. Scout is the 16-expert release with a 10 million token context. Maverick is the 128-expert release with 1 million. The card says image understanding was tested for up to 5 input images. It does not print a token price. A line on the same card offers to run the model with HF Jobs and does not print a fee for that run.
- The [OpenAI latest-model guide](https://developers.openai.com/api/docs/guides/latest-model) still says to use GPT-6.2 Astra for the most demanding tasks and GPT-6.2 Sol for complex work at a lower cost. The [pricing page](https://developers.openai.com/api/docs/pricing) still lists standard rates at or under 272K input tokens of $8 and $40 per million tokens for `gpt-6.2-astra`, and $2 and $10 for `gpt-6.2-sol`. Above 272K those rates are still $16 and $60, and $4 and $15. That matches the profile, so the profile was not rewritten.
- The [DeepSeek pricing page](https://api-docs.deepseek.com/quick_start/pricing) still marks vision on `deepseek-flash` and not on `deepseek-v4-pro`. Off-peak cache-miss rates still match the profile: $0.15 and $0.60 for flash, and $0.66 and $1.98 for v4-pro. Peak hours still double the off-peak cache-miss rate. The page lists API names and does not offer a weight file. Speech, file-parsing, and cache-write rows were not copied.

The homepage line “One workspace. Many ways to make.” was left as it stood.

## Round 8 recheck, 2026-12-04 (Asia/Shanghai)

The tools directory still opened with the English label “THE AI TOOLBOX” and the slogan “Find AI tools for your work.” A reader could not tell whether to open a chat in an app, run a model on their own computer, or generate an image. The model-family choice, the guide choice, the free-edition table, and the costs already printed on the tool cards were not rewritten. No account was used, and no image was generated.

- The [Claude pricing page](https://claude.com/pricing) still lists chat on the web, desktop, and mobile on every individual plan, including Free at $0. Pro is still $20 a month, or $17 a month when $200 is billed annually. Max is still $100 a month with five times Pro usage every five hours and every week. Ultra is still $200 a month with ten times the weekly usage of Pro and no five-hour limit for verified accounts. Prices exclude tax. The same page lists $100 a month in API credits on Max and $200 on Ultra. Those credit rows were not copied onto the Claude card. The cash cost of one conversation was still not printed.
- The [Ollama local FAQ](https://docs.ollama.com/faq) still says Ollama runs locally and does not see prompts or data when you run locally. Its API examples use `http://localhost:11434`. The [pricing page](https://ollama.com/pricing) lists Pay as you go at $0, with running models locally and no subscription, and bills each cloud model per token. Pro is $20 a month, or $200 a year at $16.67 a month, with $60 of usage credits. Max is $100 a month with $300 of usage credits. A note says running models on your own hardware is always unlimited. The per-model cloud price table was not copied. The cash cost of electricity for one local prompt was not printed.
- The [Firefly plans page](https://www.adobe.com/products/firefly/plans.html) lists Firefly Standard at US$9.99 a month with 2,000 monthly generative credits, and says that allowance can generate up to 400 images and 20 five-second videos. The compare section lists Firefly Pro at US$19.99 a month with 4,000 monthly generative credits. Free still says limited daily generations and does not print a count. The blocks that name Firefly Pro Plus do not print a monthly fee. The [credits FAQ](https://helpx.adobe.com/creative-cloud/apps/generative-ai/generative-credits-faq.html) still lists Firefly Image 4 Ultra at 20 credits per generation, and Firefly Standard at 2,000 for premium generations. The [generate-images page](https://helpx.adobe.com/firefly/web/work-with-images/generate-images/generate-images-from-text-descriptions.html), last updated 2026-11-04, still says Image 4 returns four variations and Image 4 Ultra returns one, and also names Firefly Image 5, which returns one. The Firefly card already records the 2,000 credits, the 20-credit line, and the four-and-one counts, so it was not rewritten. The daily free count remains unknown.

The homepage line “One workspace. Many ways to make.” was left as it stood.

## Round 9 recheck, 2026-12-04 (Asia/Shanghai)

The community page still opened with the label “CURIOSITY IS BETTER TOGETHER” and the slogan “Build the community together.” A reader could not tell whether a usage question belonged in Discord, in the WeChat group, or in GitHub issues. The tool choice, the model-family choice, the guide choice, the free-edition table, and the listing prices already on the page were not rewritten. No account was used, the Discord server was not joined, and the WeChat QR was not scanned. The homepage line “One workspace. Many ways to make.” was left as it stood.

- The [English README](https://github.com/chaitin/MonkeyAI/blob/main/README.md#community-and-support), commit `d73ea25c04e0` on 2026-12-03, still says to join Discord to ask questions, share tips, and learn how others use and deploy MonkeyAI. The same list links contact sales and [GitHub issues](https://github.com/chaitin/MonkeyAI/issues). The sales link was not copied onto the community page. The repository publishes no CONTRIBUTING file and no SECURITY file. Its community profile has no issue template, so those pages do not split a bug from a suggestion and do not name a private security form.
- `https://discord.gg/2pPmuyr4pP` returned HTTP 301 to `https://discord.com/invite/2pPmuyr4pP`. With `Accept-Language: en-US`, that page was titled Join the MonkeyAI Discord Server, ending in an exclamation mark, and described the server as an open-source AI workspace for teams that delivers finished work, with 296 members. The invite record lists a member verification gate and does not set an expiry. The rules text was not read. The page did not print a fee.
- The [Chinese README](https://github.com/chaitin/MonkeyAI/blob/main/README.zh-CN.md), commit `75f16719ce94` on 2026-12-03, says to join the WeChat group to exchange use and deployment experience and to get an AI resource pack. It shows `monkeyai/landing/public/wecom-community-qr.png`, whose alt text is 百智办公微信交流群二维码. That image file returned HTTP 200. The section does not print a join URL, a pack price, or a list of what the pack contains. It does not mention Discord. Its issue link is still `https://github.com/chaitin/MonkeyCode/issues`, which returned HTTP 301 to `https://github.com/chaitin/MonkeyAI/issues`. The English issues address returned HTTP 200.

## Editorial choices

- English is the international default, with Chinese and Spanish help content.
- Use independently written task examples and review checklists rather than copied official marketing copy.
- Keep the community identity visible and direct product issues to upstream.
- Keep code names, URLs, and environment variables stable across translations.
- Treat AI output as something to inspect, especially numbers, generated code, and consequential decisions.
- Do not fabricate community membership, events, endorsements, downloads, rankings, or product support guarantees.
