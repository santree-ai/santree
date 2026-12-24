# Changelog

Notes for each release, newest first. The release workflow publishes the
matching `## <version>` section as the GitHub release body **and** as the
"What's new" the in-app updater shows — write plain bullets, no heavy
markdown, because the app renders them as text. A stable tag fails the
release guard without an entry here; a beta without one falls back to a
commit-compare link.

## 0.1.19 — 2026-12-24

- Before you update: this is the last update that ends running agents, because they still live inside the old app. Finish or pause them before restarting.
- Agents and terminals now outlive the app. Quitting, a crash or an update no longer ends a running agent, a shell or a setup script. Reopen santree and every tab picks up where it was. A tab whose process is gone offers Resume, and Settings, Terminal shows the background server that runs them.
- Open web pages inside santree. The "+" menu opens a Web tab beside your agents and terminals, links you click in a terminal open there too, and Settings, Web can bring your sign-ins over from another browser on this Mac. Web tabs need macOS 14 or later, and aren't available for Daedalus projects yet.
- Use several Claude Code and Codex accounts. Add them in Settings, Agents, switch from the status bar with each account's usage in view, and right-click an agent tab to continue its conversation on another account.
- TickTick is now a ticket tracker, next to Linear and Jira. A project can read all your lists or only the ones you pick. TickTick has no triage, so Triage keeps reading a Linear or Jira project.
- Each project is linked to its own tracker, and the Tickets page lists them all together. A project with no tracker linked shows no tickets, instead of quietly using Linear. Projects you already had keep the one they were reading.
- New and experimental: read a Claude tab as a conversation, send messages and answer its permission prompts from there. Turn it on in Settings, Experimental.
- Daedalus and the English tutor moved to Settings, Experimental and are switched off after this update. If you use either, turn it back on there.
- A visual refresh across the whole app: the Mac's own system font, one set of sizes and corners, and santree's emerald for the things you act on.
- Remove a project from santree without touching its files, from its right-click menu or its settings.
- Generate in the commit box writes the message from everything the commit will include, and says why when it can't.
- Settings is grouped by what each item is for, and sessions in Settings, Terminal are listed by project and worktree.
- In the Reviews list, a filled dot marks a pull request nobody has reviewed yet and a ring one a colleague already has. Several can be checked out at once.
- Fixed new Claude Code tabs failing to open after the CLI was moved or reinstalled, tabs failing to reopen an agent Claude had moved to its own background, and clicking another project's agent saying it was still running in another tab.

## 0.1.19-beta.11 — 2026-11-03

- Fixed new Claude Code tabs failing to open after the CLI was moved or reinstalled. santree now finds the current executable when a saved or cached path no longer exists.

## 0.1.19-beta.10 — 2026-10-30

- A visual refresh across the whole app. santree now uses the Mac's own system font, with a monospace face kept for code, paths, branches and commands only.
- One consistent set of text sizes, corner radii and shadows everywhere, so lists, menus, dialogs and settings line up with each other.
- The accent is santree's emerald, used for the things you act on: the main button, switches that are on, links and keyboard focus.
- Selected rows are a quiet highlight instead of a bar down the side, and text fields no longer draw a box around themselves when you click into them.
- Badges are softer, section labels are no longer all caps, and Settings, Appearance is now a single card.
- A worktree's right-click menu no longer starts with an empty separator.

## 0.1.19-beta.9 — 2026-10-29

- New and experimental: read a Claude tab as a conversation. Turn on Settings, Experimental, Conversation view, open a new Claude tab, and press ⌘J or use the switch at the top to flip between the conversation and the terminal. Claude keeps running in its terminal the whole time.
- From the conversation you can follow each step Claude takes, send it messages, stop it, and answer its permission prompts and questions. It types into the terminal only what you could type there yourself.
- Settings has a new Experimental section. Daedalus and the English tutor moved there and are switched off after this update, so if you use either, turn it back on there.
- A tab whose subagent is waiting for permission keeps saying it needs you until that request is answered.

## 0.1.19-beta.8 — 2026-10-27

- Bring your sign-ins into Web tabs. Settings, Web imports cookies from another browser on this Mac — Chrome, Arc, Brave, Edge, Vivaldi, Opera, Chromium or Firefox — so a page opens already signed in.
- Pick a browser and the sites you want, and santree copies only those cookies into the Web tabs' own store. Importing from Chrome and the like asks macOS once to let santree read that browser's cookie key.

## 0.1.19-beta.7 — 2026-10-26

- Open web pages inside santree. The "+" menu in Trees, Triage and a review's checkout now opens a Web tab: type an address or a search, and the page opens beside your agents and terminals.
- Links you click in a terminal open in a Web tab of the same workspace, in the tab already showing that site if there is one. Shift-click opens your default browser instead.
- Web tabs keep you signed in between restarts, and each one reopens on the page it was showing.
- When a page can't open, the tab says why, like "Nothing is running at localhost:3000", and Try again retries that address once your server is up.
- Web tabs need macOS 14 or later, and aren't available for Daedalus projects yet.

## 0.1.19-beta.6 — 2026-10-26

- Use several Claude Code and Codex accounts. Add one in Settings, Agents, and sign in with the CLI's own login in the terminal that opens. Your conversations, settings, skills and agents are shared across accounts.
- Switch accounts from the status bar: it shows the account new sessions use, and its panel lists every account with its 5-hour and weekly usage. Click one to start new sessions on it. When the one in use is nearly full, the account with the most room left says so.
- Right-click an agent tab and choose "Continue on" another account to resume the same conversation there.
- Remove a project from santree: right-click it in the sidebar, or use Settings for that project. Your files and worktrees on disk are kept, and you can add the folder again later.
- Generate in the commit box now writes the message from everything the commit will include, staged or not, instead of "update". If it can't write one, it says why.

## 0.1.19-beta.5 — 2026-10-14

- Clicking an agent in the sidebar that belongs to another project no longer shows "That session is still running in another tab". Santree now waits for that project's tabs to load before deciding the agent's tab was closed.
- Settings, Terminal lists sessions by project, then by worktree, triage ticket or review, with each tab's own name, instead of one flat table of ids.
- Buttons never wrap their label onto two lines, and the ticket header moves its actions below the status when the panel is narrow. The model name in the status bar stays on one line.

## 0.1.19-beta.4 — 2026-10-13

- TickTick is now a ticket tracker, next to Linear and Jira. Connect it in Settings, TickTick, with "Sign in with TickTick" or by pasting a personal API token from TickTick's own settings. A project linked to TickTick picks which of your lists it reads, or reads them all.
- TickTick tasks show up in Tickets with a short handle like tt-3f9a2c, which also names the branch a task's worktree gets. A task's subtasks block it in the dependency graph until they are done.
- A TickTick ticket can be marked Todo, Done or Won't do and takes comments. TickTick has no triage, so Triage keeps reading a Linear or Jira project.
- Signing in to Linear, Jira or TickTick now opens the browser only once santree is ready to receive the reply.

## 0.1.19-beta.3 — 2026-10-12

- Projects can now read tickets from different trackers. Each project is linked to one Linear workspace or Jira site, and the Tickets page lists every tracker together, with a source menu to narrow it and a small logo on each row once there is more than one.
- A project with no tracker linked shows no tickets, instead of quietly using Linear. Projects you already had keep the tracker they were reading. Settings, Ticket tracker, picks the connection, and adding a project asks which one when several are connected.
- Settings is grouped by what each item is for: issue trackers, code hosting, AI harness, environment and extras. "Environment" is now called "Variables".
- In the Reviews list on the sidebar, a PR nobody has reviewed yet shows a filled dot and one a colleague already reviewed shows a ring, so you can pick up the ones still waiting for a first look.
- Checking out several PRs at once now works, shows "Creating..." right away, and deleting a PR's checkout updates at once and can't be repeated. Opening an AI review on a PR that is already checked out no longer asks to create a worktree again.
- A split layout now stays put when you switch to another project and back.
- The refresh button moved next to the list and tree toggle in the Changes list, and the Find box no longer draws a white outline when you press ⌘F.

## 0.1.19-beta.2 — 2026-10-12

- A tab whose agent Claude has moved to its own background now reopens straight onto it, instead of failing with "That session is running in the background".
- Fixed a case where a new tab could attach to an agent that had just exited, so the resumed agent never started.

## 0.1.19-beta.1 — 2026-10-12

- Agents and terminals now outlive the app. santree runs them in a small background server of its own, so quitting, a crash or an update no longer ends a running agent, a shell or a setup script. Reopen santree and every tab picks up where it was, with what it printed meanwhile.
- The update to this version is the last one that ends running agents: they still live inside the old app. Finish or pause them before restarting.
- Settings → Terminal shows the server: its version, how long it has been up and what it is running, with Restart and Stop. If it isn't running, a banner says so and offers Start.
- An agent tab whose process is gone offers Resume, one click, in Trees, Reviews and Triage.

## 0.1.18 — 2026-10-05

- Split the main area into several tab groups. Drag any tab (an agent, a terminal, a file diff, the pull request or the ticket) onto the edge of a pane to split it left, right, up or down, into the middle of a pane to move it there, or onto another tab strip to place it exactly. A preview shows where it will land before you let go, and Esc cancels.
- Each group has its own tab strip, "+" and close buttons. Splits nest in any arrangement, and a group closes when its last tab leaves.
- Two terminals or agents can now be on screen side by side, both live. Clicking into a group makes it the focused one: new tabs and ⌘T open there, and the status bar follows it.
- Drag a divider to resize, or double-click it to even out the sizes.
- Works the same in Trees, Reviews and Triage. Every worktree, pull request and ticket remembers its own layout across restarts, and the ticket tab in Reviews now stays open after a restart too.
- Fixed a running agent sometimes showing as Exited in the sidebar after it had been resumed in another tab. Clicking it then tried to open the same session a second time, which Claude refuses. It now shows as running and opens its tab, and resuming a session that is still running elsewhere says so instead.

## 0.1.17 — 2026-10-01

- Split a branch into smaller reviews from the Changes panel: commit the current part, then move remaining changes into one child branch and worktree. Choose its ticket and whether to run setup; staging is preserved and a recovery stash is kept.
- Child branches appear beneath their parent while being created. Ticket pickers fit within the window, long ticket names fit the split form, and pull request dialogs show the branch name you chose.
- Closed agent sessions can be resumed from Session history immediately. History refreshes when a terminal opens or closes, without waiting for the old Exited status to disappear.
- Claude Code settings distinguish saved account details from a working CLI, show the executable being checked and report launch errors. Changing the executable path refreshes the check.
- Daedalus projects connect through the agent on this Mac, show their app icons, and support worktrees, Git changes, terminals, setup scripts, Claude and Codex sessions, and session history on the box. Their terminals reconnect after connection loss and survive restarting santree. This Mac's Daedalus settings can be changed from Settings. Collapse the entire sidebar section from its header; your choice is remembered.
- Merged pull requests keep their purple status dot despite earlier CI failures. Find clears stale highlights and preserves match positions around Unicode text. Worktree menus can copy their pull request link.

## 0.1.17-beta.19 — 2026-10-01

- Daedalus projects show their app icons. The sidebar, the project picker and everywhere else a project is drawn use the icon its app has on Daedalus, in place of the GitHub mark. A project without one keeps the GitHub mark, and icons stay put away from home.

## 0.1.17-beta.18 — 2026-09-30

- Session history now works in Daedalus projects. The History pane lists the Claude and Codex sessions that ran in the worktree on the box, with what each was asked, its last reply, its model and cost, and its subagents. Expand a row to read more, or resume the session in a new tab on the box.
- Long transcripts are read from their start and end only, so opening history never pulls a huge file over the connection. Their message count then shows as a minimum, like "120+ msgs", and their cost isn't shown.
- A Codex session that santree didn't start isn't listed for Daedalus projects.

## 0.1.17-beta.17 — 2026-09-30

- Settings › Daedalus now has a This Mac card with this Mac's three settings: Keep awake, Claude Remote Control, and santree on the box. Flip one and Daedalus applies it within seconds. While it's on its way the switch says so, and if Daedalus doesn't apply it the card says why.
- Turning santree on opens Daedalus in your browser, where an admin confirms it by typing the start of this Mac's key. The card shows that key, with a copy button.
- When santree is off for this Mac, "Turn on santree for this Mac…" now starts that same flow.
- Only the person who installed the Daedalus agent on this Mac can change these switches. Anyone else sees them read-only. With a Daedalus agent older than 0.25, the card asks you to update it.

## 0.1.17-beta.16 — 2026-09-30

- Claude and Codex sessions in Daedalus projects now run on the box. Start one from + in a worktree, from a ticket, or as a triage investigation, and it runs there with the same prompts, models and settings as on this Mac.
- Their state shows in santree as usual: working, waiting on you, idle, and which agent is in each tab.
- If an agent isn't installed on Daedalus, its choice in the + menu stays disabled and says so.
- Session history for Daedalus projects comes next, and AI review stays off for them.

## 0.1.17-beta.15 — 2026-09-30

- Terminals and setup scripts in Daedalus projects now run on the box. Open a terminal with + or ⌘T, or Run setup, and it runs in the worktree there.
- They survive losing the connection: the terminal says "Reconnecting…" and catches up with everything it missed once santree reaches Daedalus again. They also survive quitting santree, and come back running when you reopen it.
- A program on the box can't write to this Mac's clipboard through the terminal, and its links open only as web pages.
- Agents in Daedalus projects come next: their choices in the + menu stay disabled and say so.

## 0.1.17-beta.14 — 2026-09-30

- In Daedalus projects you can now stage, unstage and discard changes, commit, push and pull, update the base branch, create and delete worktrees, split a branch, and open pull requests. It all runs on the box, and nothing runs on this Mac in its place when santree can't reach Daedalus.
- Terminals, agents and setup scripts in Daedalus projects come next. Their buttons stay disabled and say so, and creating a worktree from a ticket there makes the worktree without starting an agent.

## 0.1.17-beta.13 — 2026-09-30

- The same app as beta.11, rebuilt after a second fix to santree's own tests. Nothing changes in the app.

## 0.1.17-beta.12 — 2026-09-30

- The same app as beta.11, rebuilt after a fix to one of santree's own tests. Nothing changes in the app.

## 0.1.17-beta.11 — 2026-09-30

- Daedalus projects now show their worktrees, changes, diffs and files, read from the box. The open worktree refreshes every few seconds while it is on screen.
- Editing, terminals and agents in Daedalus projects come next: their buttons stay in place, disabled, and say so. When santree can't reach Daedalus, they say that instead, and nothing runs on this Mac in the project's place.

## 0.1.17-beta.10 — 2026-09-30

- On macOS, Settings › Daedalus now reliably says santree is off for this Mac (or that the box's key changed) instead of sometimes showing a connection error.

## 0.1.17-beta.9 — 2026-09-29

- Daedalus projects now connect through the Daedalus agent on this Mac. There is nothing to configure in Settings: install the agent, approve this Mac and turn on santree for it in Daedalus › Settings › Machines.
- Settings › Daedalus shows one status card saying how the connection is and what to do when it isn't, with a Run check button to try again now.
- The Daedalus URL, API token, SSH details and identity file are gone from Settings.

## 0.1.17-beta.8 — 2026-09-29

- Internal groundwork for connecting to Daedalus over its own secure link. Nothing changes in the app.

## 0.1.17-beta.7 — 2026-09-29

- Internal restructuring so the terminal manager and the Daedalus link protocol can be shared with Daedalus itself. Nothing changes in the app.

## 0.1.17-beta.6 — 2026-09-29

- A worktree's right-click menu can copy its GitHub pull request link, beside the path and branch.
- Split branch sits in its own group above Delete in the worktree menu.
- The Daedalus icon in Settings is monochrome like the other integrations; the sidebar keeps its colours.

## 0.1.17-beta.5 — 2026-09-29

- The expanded Split branch form now includes its collapse control in the header. When collapsed, it returns to the compact bottom-right button.
- Long ticket names fit within the split form without stretching it or adding a horizontal scrollbar.

## 0.1.17-beta.4 — 2026-09-29

- Child branches appear beneath their parent immediately with a creating status while their remaining changes move. Choose whether to run setup in the child worktree; it is off by default.
- Ticket pickers and other dropdowns open above or below their button to fit the window, keeping long lists scrollable.
- Merged pull requests show a purple status dot, even when their earlier CI checks failed.
- Find clears highlights from earlier queries, preserves accurate match positions around Unicode text, and cleans up when switching panes or files.
- The create-pull-request dialog shows the branch name you chose instead of an internal worktree ID, with a separate source and target line below its heading.

## 0.1.17-beta.3 — 2026-09-29

- Split branches directly from the Changes panel. A compact button at the bottom-right expands the form when needed; it starts collapsed on launch. The branch’s right-click menu opens the same form.
- Review and stage remaining changes using the familiar file icons and tree or list view, with file diffs in the main area. The split preview refreshes after staging, discarding, or committing.
- Choose a ticket with the app’s searchable picker, enter another ticket ID, or select no ticket. The current ticket remains selected by default.

## 0.1.17-beta.2 — 2026-09-29

- Split a branch into smaller reviews: commit the part that belongs on the current branch, then choose “Split branch…” to move the remaining changes into one child branch and worktree. Staging is preserved, and a recovery copy remains in Git stash. Commit, push and open pull requests when you are ready.
- Child branches inherit the parent’s ticket, with the option to choose another ticket or none. The split form refreshes after committing and keeps your branch name and ticket selection.
- Worktree directories removed outside the app no longer appear as usable checkouts. Their saved metadata and stack relationships are preserved.

## 0.1.16 — 2026-09-23

- Jira Cloud joins Linear as a ticket tracker, chosen per project. Connect Jira in Settings, pick which tracker a project reads, and its tickets, triage queue, comments and status changes work the way Linear's always have. Triage on a Jira project lists whatever a JQL query you set for that project matches.
- Linear can connect through its MCP server when your workspace blocks OAuth apps, and a workspace connected that way can now change tickets too: status, comments and replies. Where such a connection cannot do something, like snoozing a triage ticket or some of the Triage team rules, santree says so and why instead of offering a control that quietly fails.
- Stacked worktrees indent at every level, so a deeply nested branch sits under its real parent instead of lining up as a sibling. They also follow their open pull requests' target branches: splitting or retargeting a pull request updates the sidebar, the diffs and the branch statistics on the next refresh, including the automatic one each minute while the app is visible. A branch with no open pull request keeps its remembered base, including while offline.
- The right panel has a Refresh button on its Files, Changes and Session history panes, in both Trees and Reviews. Those panes normally keep up with an agent's edits on their own, but the filesystem watcher behind them can miss changes; this re-reads the git status, the file tree, the open file's diff, the branch's committed changes and the session list on demand.
- Press ⌘F to find text in the file you have open, whether it is showing a diff, its source or a rendered document. Enter and Shift-Enter step through the matches, ⌘G and Shift-⌘G do the same without the box focused, and Escape closes it. Lines a diff has not expanded are not searched, because they are not on screen.

## 0.1.16-beta.3 — 2026-09-15

- Worktree stacks now follow their open pull requests’ target branches. Splitting or retargeting PRs updates the sidebar, diffs, and branch statistics on refresh, including the automatic refresh each minute while the app is visible.
- Branches without an open PR keep their remembered base, including while offline.

## 0.1.16-beta.2 — 2026-09-14

- Stacked worktrees keep indenting at every level, so deeply nested branches appear beneath their actual parent instead of lining up as siblings.

## 0.1.16-beta.1 — 2026-09-14

- Connect Jira Cloud and choose Jira or Linear as the ticket tracker for each project.
- Connect Linear through its MCP server when your workspace blocks OAuth apps.

## 0.1.15 — 2026-09-12

- Pull requests waiting on your review start with one to three bars showing how big the change is, so you can pick a review that fits the time you have. Hovering a row shows how many files and lines it changes.

## 0.1.14 — 2026-09-11

- Pull requests waiting on your review show a small draft tag in the sidebar when their author hasn't marked them ready yet.
- When no Linear workspace is connected, the sidebar says so, and a Connect Linear button takes you straight to its settings. Triage stays in the sidebar greyed out instead of saying there is nothing in triage.
- A brief GitHub or Linear outage no longer shows a raw HTML error page. santree tries the read once more, says the service is temporarily unavailable if it still fails, and a refresh that fails while its data is on screen only warns you if it fails again.
- Failed reads and actions are written to the log file along with what failed, so a problem is easier to track down and report.

## 0.1.13 — 2026-09-10

- Starting a ticket always runs its agent, whatever you are looking at. The agent starts as soon as the worktree exists, even while you are on another project, and the worktree lands on the agent's tab when you open it.
- Creating a worktree for a ticket from a project's + in the sidebar now starts the task too. It used to create the worktree and stop.
- A task started while its new worktree was on screen with nothing open no longer waits for you to open a tab.

## 0.1.12 — 2026-09-10

- The "+" on a triage ticket opens a Codex session, a Claude Code session or a terminal, as many as you like. They come back after a restart, and an agent tab resumes its conversation.
- Investigations start from the ticket page. The Investigate button has a chevron beside it to pick the other provider.
- A session opened from a triage ticket shows under that ticket in the sidebar, and clicking it lands on its tab.

## 0.1.11 — 2026-09-09

- The Triage teams setting no longer lists every team in your workspace. Always show and Never show are two short rows of the teams you chose, and an Add team button opens a searchable picker to add more.

## 0.1.10 — 2026-09-09

- Triage lets you choose which teams it shows. Settings, Triage, Teams has three rules you can combine, teams whose rotation you are in, teams that assigned you a triage ticket, and teams you belong to, plus a list of every team in your Linear workspace where any team can be set to always or never show. The sidebar's Triage menu has a shortcut to it.
- Mine or All is now per team. The switch on the Triage header sets the default, and hovering a team's row shows a switch for that team alone, so one team can show its whole inbox while another shows only your tickets. A team that differs from the default keeps its switch visible.
- A team that assigned you a ticket no longer hides the rest of its inbox: set it to All and the whole inbox shows.
- A pull request's approvals now appear in its conversation, with who approved and when, and requested changes likewise. Before, an approval without a comment was left out entirely.

## 0.1.9 — 2026-09-09

- Tickets knows your teams. When your tickets span more than one team, a menu on the Tickets strip shows every team with its count, and you can show all of them, one, or any set. With every team showing, the list groups by team first. The graph and the ticket panel follow the same pick.
- Triage is organised by team. Each team in your triage is a row in the sidebar that names it and folds its tickets, with whoever holds the rotation at the row's edge. Click them for the whole schedule.
- Triage also shows a team that assigned you a ticket, even when you are not in its rotation. Only your own tickets appear for such a team, whatever the Mine/All switch says.

## 0.1.8 — 2026-09-09

- Starting a ticket no longer loses its agent. If you started one in a project while looking at a different one, Santree could create the worktree and then run nothing in it: no agent, no tab, nothing in Session history, and no error to say so. A launch now belongs to the project it was started for, so the workspace you happen to be watching can't cancel it.
- An agent queued for a worktree could also be left with nowhere to run once you clicked through to a different worktree. It starts either way now.
- A worktree being created shows itself in the sidebar. If the project or milestone it lands in was folded, it opens, and the new row is the selected one, so you can watch it being made instead of going to look for it.
- Text size is back, after 0.1.5 removed it. Cmd and plus or minus scale the whole app, terminals included, and cmd-0 puts it back to 100%. The same control is in Settings, General, under Appearance. It works while a terminal has focus, and the numpad's own plus and minus step it too.

## 0.1.7 — 2026-09-08

- Send your logs in one press. Settings → General → Diagnostics writes every Santree log, plus the version and system it ran on, into a single text file in your downloads folder, and shows you the path to copy. It's what to attach when something goes wrong. The file holds project and branch names, ticket ids and file paths, so give it a read before sharing it outside your team.
- In Triage, the panel on the right lines up with the tabs again instead of starting a row below them.

## 0.1.6 — 2026-09-05

- Prompts can be shared through the repo. A project's prompts live in `.santree/prompts/<name>.njk`, committed with the code, so everyone who clones it gets the same triage, work and review prompts on the next pull. Settings → Prompts has a Project / Personal switch for each project: Project is the shared file, Personal is yours alone, on top of it. Santree now writes a `.santree/.gitignore` so those files can be committed while worktrees stay out of git.
- Extend a prompt instead of replacing it. Each prompt has fields at the points where your own knowledge belongs — for triage, your live-data sources, ownership conventions and known pitfalls; for the others, anything else — shown in place in Santree's text, so you see where what you add lands. Fill a field and you keep receiving Santree's updates to everything around it. "Take over" copies the text to edit freely and tells you when Santree's version has changed since; "Extend instead" goes back.
- The built-in triage prompt is generic now. It used to carry one company's tools, hostnames and team names; those belong in that company's project prompts, which is exactly where they can go.
- A ticket starts in the project the Work default names, every time: from the Tickets list, the launch queue, a ticket's Run, the graph, and the workspace's own "Start a task". A ticket that only one of your projects carries never asks; otherwise the picker offers just the projects that share its Linear workspace. Before this, a start could land in whichever project was on screen.
- The url names the open workspace (`/trees?project=&tree=`), so a sidebar click is one navigation, a reload returns exactly there, and the rail lights the same row the view shows.
- Two launches that never happened now do: a background launch in a project other than the one on screen silently never started, and a launch in a project you had not opened left a permanent "Creating workspace…" row.

## 0.1.5 — 2026-09-04

- Triage lives in the sidebar. A Triage section lists who is on rotation (click it to see the shifts), the tickets waiting with their SLA, and a folded Snoozed group, with a Mine / All switch on its title. The queue is always soonest SLA first. Opening a ticket gives it a workspace of its own: a Linear tab with the ticket, one tab per investigating agent, and a terminal.
- A triage ticket runs on a project you attach to it, on that project's main branch, and no worktree is created. The first thing that needs one asks which project, with a default you can set in Settings. Work has a default project too: when more than one of your projects shares a ticket's Linear workspace, Run and the launch queue start it there, and a ticket only one project carries never asks.
- Your own pull request is reached through its worktree, not the sidebar. The pull request pane and the ticket pane in the right panel each gained an expand control that opens the full page as a closable tab: the whole pull request with its Conversation, Commits, Checks and Files changed, or the ticket with its discussion. The Linear and GitHub marks on a worktree's row open those same tabs.
- A pull request's work queue collects reviewer threads, failing checks, AI draft comments and your own notes, each with a link back to its source. "Start work" hands every open item to an agent in the worktree; commits and pushes stay yours. The prompt it uses is editable in Settings → Prompts as "Work on queue items", and its preview renders over a sample queue you build yourself.
- Settings → Prompts explains what the prompts are (Jinja templates, rendered by minijinja) and links to the syntax, filter and test references. The rail's groups fold, each prompt wears its workflow's icon, and the English tutor prompts are shown read-only.
- Codex sessions appear in the sidebar as soon as a tab opens, and Santree launches the Codex CLI directly instead of running a background service. That removes the "thread already has an active writer" resume failures and a leak that could leave stray helper processes running. Codex sign-in status is read correctly again.
- Agent status is more accurate. A long tool call keeps reading as working, an agent whose terminal has closed no longer lingers, a running agent in Triage or an AI review no longer shows as finished, and the status bar counts agents you started yourself in a terminal as well as the ones Santree launched.
- Session history is clickable. Pick a past session to resume it in a new tab, or expand it to see how it opened, its last few messages, the subagents it spawned and what it cost. Titles and summaries no longer show Santree's own internal messages as if you had typed them.
- Worktrees no longer need a Linear ticket. Create one from a project's + button, choosing a ticket, an existing branch, or a new branch, with an optional parent worktree. Pull requests are matched to a worktree by branch, so one opened from GitHub or with a renamed title is found instead of offering "Create PR" over it.
- Worktrees cut to review a pull request no longer strand themselves. Once the pull request is merged or closed, the checkout comes back as an ordinary worktree in Trees, where you can delete it. Nothing is deleted for you.
- A workspace's Terminal tab can be closed, and closing every tab lands you on the welcome screen, which is also where Santree opens now. Reloading the window still returns you to where you were.
- Santree is black and white. The accent colour is gone; emphasis comes from contrast and weight, and green is kept only where it means something, like a passing check or an added line. Light mode works properly for the first time, toggle switches are readable in dark mode, and focus outlines are subtler and no longer appear when clicking with a pointer.
- The sidebar groups by Linear project as well as milestone, shows each project's pull request and worktree counts beside their icons, and counts agents per provider. Project deadlines and milestone groups are back (the query behind them had grown past Linear's complexity limit, which was also the "Query too complex" error on refresh). Every ticket shows its assignee's face, and the cycle mark is Linear's own: the ring fills as the cycle's time runs.
- Claude usage shows the 5-hour, weekly and per-model windows again, each with its own reset time, and the context meter follows the agent tab you are looking at. Resource usage reports CPU against the machine's core count. Santree's own development checkout is excluded from Usage totals.
- Settings are reorganised into Integrations and Agents with Usage alongside them, GitHub sign-in can be run from Settings, and Appearance moved into General beside Updates. Gone: the text size setting and its ⌘+, ⌘− and ⌘0 shortcuts, manual triage ordering, the "Show snoozed issues", "Be a good citizen" and "Show my own pull requests" settings, and the permanent Triage workspace.
- Fixes: dragging across several lines of your own pull request's diff leaves one comment on the whole range again; the window can be dragged by the top of the welcome screen; Santree no longer starts a fresh session when it cannot read your saved conversations; opening a Claude or Codex tab on a project's main checkout starts the agent instead of a plain shell.

## 0.1.5-beta.6 — 2026-09-02

- Triage moved into the sidebar. A Triage section lists who is on rotation (click it to see the shifts), the tickets waiting with their SLA, and a folded Snoozed group; the Mine / All switch sits on its title. Opening a ticket gives it a workspace of its own: a Linear tab with the ticket, one tab per investigating agent, and a terminal.
- A triage ticket now runs on a project you attach to it, on that project's main branch, and no worktree is created. The first thing that needs one asks which project, with a default you can set in Settings. Its right panel carries the attachment, the project's files and the sessions that have run there.
- Every project row in the sidebar now shows its pull requests and its worktrees as counts beside their icons, instead of hiding the worktree count until you hover.
- The text size setting is gone, along with its ⌘+, ⌘− and ⌘0 shortcuts. The app draws at one size again.
- Appearance is no longer its own settings tab. Theme and display names now sit in General, beside Updates.
- Worktrees cut to review a pull request no longer strand themselves. Once the pull request is merged or closed, the checkout comes back as an ordinary worktree in Trees, where you can delete it. Nothing is deleted for you, and any checkout left over from before shows up on the next launch.
- Manual ordering of triage tickets is gone, together with the order menu, drag-to-reorder and batch "Investigate N tickets". The queue is always soonest SLA first. The "Show snoozed issues" and "Be a good citizen" settings are gone too — the Snoozed group and the Mine / All switch replace them.
- The "My PRs" rows are gone from the sidebar, and with them the "Show my own pull requests" setting. Your own pull request is reached through its worktree.
- The pull request pane and the ticket pane in the right panel each gained an expand control that opens the full page as a closable tab: the whole pull request with its Conversation, Commits, Checks and Files changed, or the ticket with its discussion. Reviews got the same for the ticket.
- The Linear and GitHub marks on a worktree's sidebar row now open those full pages as tabs, instead of turning the right panel to the ticket or the pull request.
- The prompt "Start work" hands an agent — every open item in a pull request's work queue — is now editable in Settings → Prompts, under Reviews, as “Work on queue items”. Its default explains each kind of item the queue holds and lays the items out one by one, and its preview renders over a sample queue you build yourself: add a failing check, a review comment, an AI draft or a note, and see exactly what the agent would be given.
- Settings → Prompts got a header that says what the prompts are — Jinja templates, rendered by minijinja — whose defaults you are looking at, and links to the syntax, filter and test references. The rail's groups fold, each prompt wears its workflow's icon, and prompts that take no ticket no longer offer the sample-ticket picker. The English tutor and English analysis prompts are shown read-only: the tutor's wording is part of the hook santree configures around it, and the analysis's output is what its pane renders.
- Work has a default project, like Triage. When more than one of your projects shares a ticket's Linear workspace, Run and the launch queue both start it in that project; without one set, the first such start asks which and offers to remember the answer. A ticket only one project carries never asks.
- Every ticket in the list shows its assignee's face, your own tickets included. Before, only tickets assigned to someone else did.
- The cycle mark is Linear's own: the ring fills as the cycle's time runs, so every ticket in the current cycle shows how far along it is.

## 0.1.5-beta.5 — 2026-08-31

- A workspace's Terminal tab can be closed. It still opens by default, but it is no longer permanent, and closing it is remembered for that worktree.
- Close every tab in a workspace and you land back on the welcome screen, with a button to start a terminal again. Past agents are still there to resume in Session history.

## 0.1.5-beta.4 — 2026-08-31

- Project deadlines and milestone groups are back in the sidebar. The query behind them had grown past Linear's per-request complexity limit, which also caused the "Query too complex" error on refresh.
- Toggle switches are readable in dark mode again — the knob no longer disappears into the track.
- When manual triage ordering is locked because the Linear connection is read-only, the queue now says so and points at the setting to change, instead of just refusing to drag.
- The window can be dragged by the top of the welcome screen, like every other view.

## 0.1.5-beta.3 — 2026-08-30

- Santree is black and white. The green accent is gone; emphasis now comes from contrast and weight instead of colour, and green is kept only where it means something, like a passing check or an added line.
- Light mode works properly for the first time. It had been overridden at startup, which left some text nearly unreadable against a light background.
- Opening a Claude or Codex tab on a project's main checkout starts the agent instead of dropping you into a plain shell.
- Santree opens on its welcome screen again instead of reopening whatever worktree you last had selected. Reloading the window still returns you to where you were.
- Session history is clickable. Pick a past session to resume that conversation in a new tab, or expand it to see how it opened, its last few messages, the subagents it spawned and what it cost.
- A running agent in Triage or an AI review no longer shows as finished, and quitting a Codex review no longer marks the Claude review of the same pull request as exited.
- The agent count in the status bar now includes agents you started yourself in a terminal, not only ones Santree launched.
- Dragging across several lines of your own pull request's diff leaves one comment on the whole range again.
- Session titles and summaries no longer show Santree's own internal messages as if you had typed them.
- Project and milestone rows in the sidebar no longer look clickable. They group work; they do not open anything.
- A ticket that appears because it blocks another one now shows its milestone and its project's due date, so the same project looks the same in every repository.
- The permanent Triage workspace is gone. The project's main branch in the sidebar does the same job.
- The Triage switch can no longer be turned on with the keyboard while Linear is disconnected.
- Santree no longer starts a fresh session when it cannot read your saved conversations; it says so and leaves them alone.

## 0.1.5-beta.2 — 2026-08-29

- Codex sessions now appear in the sidebar as soon as a tab opens. Codex only reports a session once its first prompt is sent, so Santree also recognises the running agent from the process itself.
- Santree no longer runs a background Codex service. It launches the Codex CLI directly, which removes the "thread already has an active writer" resume failures and a process leak that could leave dozens of stray helpers running.
- Codex sign-in status is read correctly again; it previously always showed "Not signed in".
- Agent status is more accurate: a long tool call keeps reading as working instead of falling back to idle, and an agent whose terminal has closed no longer lingers.
- Pull requests are matched to a worktree by branch, so a PR opened from GitHub or with a renamed title is found instead of offering "Create PR" over an existing one.
- Worktrees no longer need a Linear ticket. Create one from a project's + button, choosing a ticket, an existing branch, or a new branch, with an optional parent worktree.
- Claude usage shows the 5-hour, weekly, and per-model windows again, each with its own reset time. The context meter now follows the agent tab you are looking at instead of showing an unrelated session.
- Resource usage reports CPU against the machine's core count, with hover notes explaining both figures.
- Settings are reorganised into Integrations and Agents sections with Usage alongside them, and GitHub sign-in can be run from Settings the way Claude's already could.
- The sidebar groups by Linear project as well as milestone (Settings, Linear), counts agents per provider, and stays quieter at rest.
- Focus outlines are subtler throughout and no longer appear when clicking with a pointer.

## 0.1.5-beta.1 — 2026-08-27

- Reviews now includes an editable Improvements worklist for manual notes, GitHub review threads, and local AI comments, with visible source links and file-and-line navigation.
- Open review improvements can be handed to a guarded Claude session in the PR's Work workspace, using the latest thread context; the agent can mark completed items through PR-scoped Santree tools while commits and pushes remain under user control.
- Santree's own development checkout is excluded from Usage totals and recent sessions.
- Work workspace loading now keeps its layout stable and uses a compact terminal-style braille spinner instead of flashing empty content.

## 0.1.4 — 2026-08-27

- Linear milestones now organize work inside each project across Issues, Trees, and Reviews, with collapsible sections, target dates, and clean graph boundaries. Projects that do not use milestones stay uncluttered.
- Linear subtasks now appear as nested rows in Issues and as dependencies of their parent task in the graph, readiness checks, and issue details.
- Reviews now show stacked pull requests as parent and child branches, and the resizable detail sidebar keeps the main diff and all actions visible at compact widths.
- Agent setup now treats Claude Code and Codex independently: either provider can be used on its own, installed providers report setup problems inline, and new installs default to Claude Code.
- Fixed Codex helper drafts, per-workflow model selection, queued-ticket highlighting, the hidden Dev terminal launch path, and Trees milestone metadata loading.

## 0.1.4-beta.6 — 2026-08-26

- Linear milestones now organize work inside each project across Issues, Trees, and Reviews, following Linear's own milestone order and target dates.
- Reviews now show stacked pull requests as parent and child branches, matching the dependency structure already visible in Trees.
- Fixed the Reviews detail sidebar so resizing it reflows the diff instead of covering the main pane, while keeping branch, tree, GitHub, and panel actions visible at compact widths.

## 0.1.4-beta.5 — 2026-08-26

- Fixed AI commit messages and PR descriptions when Codex is the configured helper: the Codex CLI rejected Santree's own sandbox arguments, so every draft silently fell back to "update". Helper failures are now also recorded in the app log instead of vanishing.

## 0.1.4-beta.4 — 2026-08-26

- Removed the per-launch model picker from the Issues launch tray. Every launch now runs the model configured for its agent in Settings → Actions → Work; the tray shows which one that is. Previously, switching the tray's agent could launch with the other provider's model.

## 0.1.4-beta.3 — 2026-08-26

- Fixed the Issues and Triage lists so only the ticket you are looking at is highlighted; queued tickets are marked by their checkbox instead of a second, near-identical tint.

## 0.1.4-beta.2 — 2026-08-25

- Updated Santree's website, interactive product demo, setup guide, and public metadata to present Codex and Claude Code as first-class providers.

## 0.1.4-beta.1 — 2026-08-25

- Fixed the hidden Dev terminal so its persistent Claude session launches in the configured Santree checkout again, while rejecting unconfigured repository paths.

## 0.1.3 — 2026-08-25

- Triage queues can now be ordered by attention, due date, priority, creation
  date, or a shared manual order. Manual mode supports drag and drop, keyboard
  reordering, optimistic updates, and undo while respecting read-only access.
- Triage now separates active investigations, waiting issues, and snoozed work
  into clear lanes, and surfaces live agent activity, issue due dates, project
  deadlines, priority, and estimates directly in the queue.
- Issues, Trees, Triage, and Reviews now share a quieter, more consistent card
  and selection system with richer work signals and clearer project grouping.
- Ticket titles render their Markdown consistently across every workflow, with
  improved wrapping for long inline-code titles and narrow side panels.
- Reviews and Triage open on useful home surfaces with workload summaries,
  suggested next items, and discoverable keyboard shortcuts.
- AI review badges now count only current draft comments and update immediately
  as drafts are created, removed, or published.

## 0.1.3-beta.1 — 2026-08-24

- Reviews and Triage now open on useful, unselected home surfaces with clear
  workload summaries, suggested next items, priority and SLA context, and
  discoverable keyboard shortcuts.
- AI review badges now count only the draft comments currently waiting for you,
  update immediately when a draft is deleted, and stay synchronized as review
  agents add or publish drafts.

## 0.1.2 — 2026-08-24

- Codex is now a first-class agent throughout Santree, with its real interactive
  terminal, Codex-managed authentication, live models and reasoning options,
  durable sessions, and provider-aware state and usage.
- Claude Code and Codex can work side by side in Work, Triage, Trees, and
  Reviews. Existing sessions keep their original provider, while each workflow
  remembers separate settings for every configured agent.
- AI reviews now support provider-specific sessions, briefs, and draft comments.
  Codex reviews receive Santree's review tools without exposing GitHub writes,
  and drafts remain private until you explicitly add and submit them.
- Work helpers can independently use the configured provider for commit messages
  and pull request descriptions, regardless of which agent wrote the code.
- Reviews, Trees, Triage, Issues, Agents, and Settings have a cleaner shared
  visual system with stronger grouping, clearer priority and activity signals,
  responsive panels, and less visual noise.
- A global command palette and discoverable keyboard shortcuts provide fast
  access to tickets, pull requests, worktrees, sessions, and navigation.
- Fixed review diff rendering, stale or duplicated review counts, incorrect
  provider branding, sluggish panel resizing, noisy development warnings, and
  several startup and session-resume failures found during the beta cycle.

## 0.1.2-beta.13 — 2026-08-24

- Agent settings now keep provider-specific workflow choices separate, show
  Claude Code version availability, and place Claude Remote Control with the
  Claude Code agent settings.
- Trees now name new agent tabs for the provider that actually runs them and
  consistently use the configured Work agent.
- The Reviews sidebar now puts your PRs first, makes every section collapsible,
  and removes duplicate review rows and counts.
- Opening a pull request as a tree now reuses its existing checkout, targets the
  correct registered repository, and prevents conflicting branch or worktree
  identities from launching against the wrong code.
- Agent integrations are marked as work in progress, and new Linear connections
  request read-only access by default.

## 0.1.2-beta.11 — 2026-08-24

- Commit-message and PR-description controls now show the provider configured
  for that helper instead of always showing Claude Code.
- Review actions now follow the selected provider tab, with the correct icon and
  explicit labels such as "Open Codex review" and "Open Claude Code review."

## 0.1.2-beta.10 — 2026-08-24

- AI review tabs now show only the draft comments created by that provider, so
  Codex and Claude Code no longer share the same badge and footer count.
- Codex AI reviews now load Santree's draft-comment and review-brief tools in
  both new and resumed sessions. Missing review tools fail visibly instead of
  silently starting a review that cannot save its findings.

## 0.1.2-beta.9 — 2026-08-24

- Fixed new Codex terminals failing to attach with a request-rejected error.
  Threads are now made durable before the interactive Codex terminal resumes
  them, and unusable thread IDs created by beta.8 recover automatically.
- Codex reasoning-effort menus now come from each model's live capabilities,
  including model-specific defaults and options such as ultra where supported.
- Fixed ended AI-review sessions collapsing against the left edge instead of
  filling the review pane.

## 0.1.2-beta.7 — 2026-08-24

- Fixed Codex settings and agent launches failing with “Codex initialize timed
  out.” Santree now speaks the App Server's Unix WebSocket transport correctly,
  with bounded startup time, short private socket paths, and reliable process
  cleanup when a connection fails.

## 0.1.2-beta.6 — 2026-08-24

- Codex is now the default agent for new work, investigations, Ask AI, Fix CI,
  and manual agent tabs. Existing Claude sessions and tabs keep their provider
  and continue to resume as before; AI Review keeps its existing Claude tools
  in this beta.
- Codex runs through its own App Server while the real Codex terminal remains
  interactive. Settings now shows the detected CLI, account, models, reasoning
  options, rate limits, and login controls.
- Agent sessions now use one provider-neutral contract, so future providers can
  plug into the same session, tab, workflow, and launch boundaries without
  adding provider branches throughout the app.
- Tightened agent-launch security around persisted provider identity, review
  checkout paths, App Server sockets, executable resolution, and Codex sandbox
  permissions.

## 0.1.2-beta.5 — 2026-08-23

- New: AI review. In the Reviews tab, "Review with AI" opens a Claude session
  on the pull request that reads it and writes its findings back into santree:
  a brief beside the diff, and draft comments anchored to the lines they are
  about. You edit or delete each one and add the ones you keep to your own
  pending review, then send it with Finish review as usual. Nothing it writes
  reaches GitHub until you add it.
- The session can read your connected tools while it reviews, so it can check
  the change against the ticket and the documents that ticket links to.
- A draft written before someone pushed is flagged rather than sent, since its
  line numbers no longer describe the code.
- The review brief is now written by that session instead of a separate
  background call, so it arrives while you watch and you can ask for changes.

## 0.1.2-beta.4 — 2026-08-23

- Pressing the + in a diff and dragging now covers every line you drag over.
  In beta.3 it still stopped at the line you started from: the range only grew
  while the pointer was over the line numbers, and the + sits half over the
  code, so dragging down left the gutter immediately.

## 0.1.2-beta.3 — 2026-08-23

- Range comments now start where you reach for them. Press the + in a diff's
  line-number gutter and drag; let go, and the comment box opens on every line
  you covered. Pressing the + used to open the box straight away, which left no
  way to drag past the first line. Clicking it without dragging still comments
  on that one line.
- Reworded a lot of the text across the app and the website.

## 0.1.2-beta.2 — 2026-08-23

- Review comments can cover a range of lines. Drag down the line numbers in a
  PR diff and click the + on the last line you picked; the comment lands on
  the whole range, the way it does on GitHub.
- Suggest a change from the comment box. The Suggestion button drops in a
  block already filled with the lines you're commenting on, and a suggestion
  someone posts now shows as the change it proposes: the lines it replaces in
  red above the ones it suggests in green.
- The comment box itself reads like GitHub's: who you're commenting as, which
  line you're on, and Cancel / Comment / Start a review.
- Fixed the colours inside a diff in dark mode. Comment boxes and comment
  threads had lost their text shades and sat on a different black from the
  diff around them.
- The hidden Dev tab gained two panes: Files, to browse the checkout, read the
  diff of what changed and commit it; and Release, to bump the version, write
  the changelog entry, tag and push a release without leaving the app.

## 0.1.2-beta.1 — 2026-08-21

- New keep-awake toggle in the top bar (the coffee cup, macOS only): hold the
  Mac awake (no sleep, no lock screen) while a long agent run is on screen.
- The keep-awake toggle is now remembered. Turn it on and it stays on across
  restarts until you turn it off; it starts off on a fresh install. Quitting
  santree always lets the Mac sleep again.

## 0.1.1 — 2026-08-20

- santree now updates itself. Settings → Updates checks your release channel,
  downloads, and relaunches; a background check runs shortly after launch and
  every six hours, announcing new versions with a toast.
- Release channels: Stable gets finished releases, Beta gets every build as it
  ships. The channel is a dropdown in Settings → Updates, and updates only
  ever move forward.
- Linear can be connected read-only. Choose the permissions santree requests
  in Settings → Integrations; everything that writes to Linear (status
  changes, comments, the "move to In Progress" automation) disables itself
  with an explanation when writes aren't available. Flipping to read-only
  applies immediately, no reconnect needed.
- Local GitHub settings are one tabbed card, matching the Agents screen.
- The DMG installer got its background and icon layout back.

## 0.1.0 — 2026-08-19

- First signed, notarized macOS release: one universal DMG (Apple Silicon +
  Intel), built, verified and published entirely from CI.
