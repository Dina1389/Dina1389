# Shot list: screen recordings to make yourself

**Why:** I can't record the real Claude interface from here. There's no signed-in Claude account, no desktop app, and no Apple Watch in this environment, and the official screenshots on assets.claude.com are blocked. The video uses clearly labelled schematics built from the official docs. These recordings would replace them.

**Recording settings:** a vertical 1080×1920 frame if possible, or 16:9 at 2× resolution (it will be cropped). 30 fps, light theme, browser zoom 125–150% so text is readable on a phone, and a large cursor. Hide your email and real account data, and use a demo account if you can.

| # | Scene | Where | Steps to record | Length |
|---|---|---|---|---|
| R1 | Projects | claude.ai (Team/Enterprise account with Projects turned on) | 1) Click **Projects** in the sidebar. 2) Click **New project**. 3) Type the name "Product launch" and the goal "Plan the launch of our new app". 4) Click **Create project**. 5) In the project conversation, type: "Research competitors, draft the landing page, and write the launch email." 6) Wait for the threads to appear. 7) Open the **Overview** pane and show the groups. | 60–90 s |
| R2 | Projects (admin) | Organization settings → Projects | Show the "Turn projects on" switch (no need to change it) | 10 s |
| R3 | Plugins | claude.ai/plugins | 1) Click **Plugins** in the sidebar. 2) Show "Your plugins". 3) Tap the Skills and Connectors filters. 4) Open one verified plugin and add it. 5) In a new chat, type **/** and pick the skill. | 45 s |
| R4 | Design | claude.ai → Artifacts | 1) Open **Artifacts**. 2) Under "Make something new", click **Design**. 3) Type a short prompt: "A simple poster for a coffee shop opening, warm colours". 4) Show the result. 5) If you have an old project at claude.ai/design, show the **Move to Claude** button. | 60 s |
| R5 | Science | claude.ai/science (Pro/Max/Ultra, if it has reached your account) | 1) Click **Turn on Claude Science**. 2) Upload a small demo CSV with two groups (e.g. 20 values each). 3) Prompt: "Compare group A and group B, run a t-test, and make a bar chart." 4) Show the code, the chart and the table. | 60–90 s |
| R6 | Apple Watch | Watch + iPhone (watchOS 26+) | Record the watch screen (screen recording on the paired iPhone, or a filmed close-up): open Claude → **New session** → ask "What should I make for dinner?" → show an approval with **Allow once**. | 30 s |
| R7 | MCP | claude.ai with a connector that supports tasks or elicitation (e.g. Supabase) | Trigger an action that shows a confirmation form, then click **Accept** | 30 s |
| R8 | Claude Code | Terminal (v2.1.337+) | 1) Run `claude`. 2) Type `/plugin install owner/repo` with a real public plugin repo. 3) Show the plugin ready. 4) Optional: `/plugin install claude-security@claude-plugins-official`. | 30–45 s |
| R9 | Mobile | Claude app on iPhone/Android | 1) Ask "Quiz me on the solar system" to get a quiz card. 2) Menu → your picture → **Settings → Wellbeing → Reflect**. | 30 s |

After recording, send me the files and I'll place each one in its scene in place of the schematic, with zoom-ins on the important buttons.
