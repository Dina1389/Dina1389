# Claude updates, Nov 24 – Dec 5, 2026: confirmed list and sources

Research date: Dec 6, 2026. Sources checked: claude.com/changelog, anthropic.com/news, platform.claude.com release notes, github.com/anthropics/claude-code/releases, support.claude.com, claude.com/marketplace/connectors-plugins.

"Install Claude artifacts as apps" (Nov 24) was covered in the previous video, so it is left out.

## In the video

| # | Update | Date | Status | Plans | Where / how | Official source |
|---|---|---|---|---|---|---|
| 01 | **New Projects**: one conversation, Claude splits the work into parallel threads and flags what needs your input | Nov 30 | Beta | Team, Enterprise (an Owner turns it on). Team turns on by default Dec 9 unless an Owner chooses "Keep disabled" | Sidebar → Projects → **New project** → Name / "What do you want to work on?" → **Create project**. Overview groups: Ready for review, Waiting on you, Working… Admin: Organization settings → Projects | claude.com/changelog/claude-projects-beta-team-enterprise · claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise · code.claude.com/docs/en/claude-projects |
| 02 | **One Plugins page** for skills, connectors and plugins | Nov 30 (Team rollout) | GA, rolling out | Free/Pro/Max/Ultra already have it; Team from Nov 30; Enterprise in the coming weeks | Sidebar "Customize" is now **Plugins** (claude.ai/plugins). Filter by skills or connectors, browse by category. Use a skill with **+** or **/** in chat | claude.com/changelog/plugins-page-reaches-team-enterprise · support.claude.com/en/articles/17740565 |
| 03 | **Claude Design moves into Claude** as an artifact type | Dec 1 | Move tool rolling out to paid plans | All plans | **Artifacts** page → "Make something new" → **Design**. Old projects: **Move to Claude** or Share → Project HTML → Export (ZIP). claude.ai/design closes **Dec 14** | claude.com/changelog/claude-design-has-moved-into-claude · support.claude.com/en/articles/17440474 |
| 04 | **Claude Science inside Claude** (web and desktop) | Dec 2 | Beta, rolling out | Pro, Max, Ultra first; Team and Enterprise next | claude.ai/science → **Turn on Claude Science**, then ask in plain language. Standalone app closes **Dec 16** (Enterprise: Jan 8, 2027) | claude.com/changelog/claude-science-moving-into-claude · claude.com/docs/claude-science-in-claude/overview |
| 05 | **Claude for Apple Watch** | Dec 1 | GA | All plans (Enterprise off by default) | Update Claude on iPhone → open Claude on the watch (install from the Watch app if missing) → **New session**. Approvals: **Allow once / Always allow / Decline**. Needs watchOS 26+ | claude.com/changelog/claude-comes-to-apple-watch · support.claude.com/en/articles/18637277 |
| 06a | **Skills over MCP**: connectors deliver their own skills | Nov 24 | Beta | On by default for Pro/Max/Ultra; Team/Enterprise need admin switches | Automatic with supporting connectors (e.g. Shopify, HubSpot, Atlassian) | claude.com/changelog/mcp-servers-now-deliver-skills · claude.com/resources/articles/skills-over-mcp-tasks-and-more |
| 06b | **MCP background tasks** | Nov 24 | GA (Pro/Max/Ultra); rolling out to Team/Enterprise | Same | New chats in the unified Claude experience and Claude Code on the web | claude.com/changelog/background-mcp-tasks-come-to-claude-code-on-the-web |
| 06c | **MCP elicitation**: a server pauses to ask via a form or link | Nov 24 | GA (Pro/Max/Ultra); rolling out to Team/Enterprise | Same | Appears when a server requests input (e.g. Supabase cost confirmation) | claude.com/changelog/mcp-elicitation |
| 07a | **Claude Code: `/plugin install <git address>`** | v2.1.337, Dec 4 | Released | All Claude Code users | Type or paste a `git@`, `https://` or `owner/repo` address | github.com/anthropics/claude-code/releases |
| 07b | **Claude Code: "Run in background" for a running skill** | v2.1.337, Dec 4 | Released | Desktop, cloud and Remote Control sessions (not third-party providers) | Click "Run in background" | same |
| 07c | **Claude Security plugin** triages findings, maps the attack surface, reviews PRs | Nov 24 | Beta | Paid plans, Claude API, Bedrock, Google Cloud, Microsoft Foundry | `/plugin install claude-security@claude-plugins-official` | claude.com/changelog/claude-security-plugin-triages-findings |
| 08 | **Mobile**: quiz, translation and link cards; **monthly recap (Reflect)** on phones | Nov 24 | GA, rolling out | Cards: Free/Pro/Max/Team. Recap: Free/Pro/Max/Ultra with memory on | Recap: Settings → Wellbeing → Reflect | claude.com/changelog/cards-come-to-iphone-and-android · claude.com/changelog/monthly-recap-comes-to-phones |
| 09a | **Auto-connect** | Dec 1 | GA | Eligible Team and Enterprise | Admin settings → Connectors | claude.com/changelog/claude-auto-connect-is-generally-available |
| 09b | **Mobile app restriction** | Dec 2 | GA | Team, Enterprise | Organization settings → "Mobile app restriction" | claude.com/changelog/control-claude-mobile-access |
| 09c | **Sensitivity-label blocking** (Microsoft Purview, Microsoft 365 connector, Claude for Word/Excel/PowerPoint/Outlook) | Dec 2 | GA | Enterprise | Organization settings → Data and privacy → Blocked sensitivity labels | claude.com/changelog/sensitivity-label-blocking-generally-available |
| 09d | **File checks for Inference hooks** (enterprise file scanning) | Dec 4 | Beta | Enterprise | Organization settings → Data and privacy → Inference hooks → "Check files" | claude.com/changelog/inference-hooks-check-uploaded-files · platform.claude.com release notes |
| 09e | **Claude Managed Agents on Amazon Bedrock** | Dec 1 | Beta | API / AWS customers in supported regions | Docs: platform.claude.com/docs/en/managed-agents/amazon-bedrock | claude.com/changelog/claude-managed-agents-on-amazon-bedrock |
| 09f | **Terraform provider** | Dec 3 | Beta | API | `source = "anthropics/anthropic"` | claude.com/changelog/manage-claude-platform-with-terraform |
| — | **Sonnet 4.6 leaves the model selector Dec 8** (Free/Pro/Max/Ultra); Sonnet 4.5 retired on the API (Nov 30) | Nov 24 / Nov 30 | Deprecation | — | Switch to Sonnet 5.5 | claude.com/changelog |

## Checked but not included

| Item from the starting list | Result |
|---|---|
| Unified Plugins Experience | The one-page Plugins launch is dated **Nov 20**, outside the window. Only the Team rollout (Nov 30) is in range, and it is covered as #02. |
| Parallel Workstreams | No separate update. Parallel threads are part of the new Projects (#01). |
| Claude Reflect | No separate launch. "Reflect" is where the monthly recap lives (Settings → Wellbeing → Reflect); its mobile release is covered in #08. |
| File transfers with connectors | No official entry in the window. The Nov 24 article only says "File Uploads: rolling out soon". |
| Slash Commands | No dedicated entry. Claude Code added `/access`, `/claude-api harness-audit`, `/desktop` on Linux and `/help` search; the video uses only `/plugin install`. |
| Microsoft 365 Updates | Only sensitivity-label blocking (#09c). |
| Anthropic news (Dec 2, Dec 5) | Two joint statements on post-quantum cryptography. These are security policy, not product features, so they are left out. |

## Not verified

- Claude Code releases v2.1.332–v2.1.334 were read only from a summary of the releases page. The video uses only v2.1.337 items, which were read verbatim.
- Official screenshots are hosted on assets.claude.com, which this environment blocks, so they could not be downloaded.
