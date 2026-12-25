# Rules for agents in `civ7-ui`

This repo holds everything people see of the Civ VII Match Bot. The person who works here most is a designer: they draw wireframes and change Discord messages in `index.html`, and they don't write code. Keep it that way:

- No build step, no framework, no packages. Everything opens with a double-click, so no `fetch` and no `import` in `index.html` and `pages/`.
- Never overwrite, move or delete their drawings in `wireframes/`. Only `today*.png` is yours.
- Don't undo a choice they made in `messages/` or `pages/`. If a design can't work, say why and offer the closest thing that does.
- Talk to them in plain words, without file names or terms from programming where possible.

The bot itself is in `civ7-core`, save files, the map editor and the lobby card in `civ7-saves`. `civ7-core/docs/REPOS.md` tells how the repos work together.

## Building something from a drawing

1. `git pull`. Read `wireframes/<name>/notes.md` and look at every drawing in that folder, newest last.
2. Look at the page with its examples: `index.html#page/<name>/0`, or `pages/<name>.html?example=2` alone.
3. Change `pages/<name>.html` and `pages/styles/<name>.css`. Colors and fonts that several pages share belong in `pages/styles/tokens.css`. How values get into a page is explained at the top of `pages/fill.js`.
4. Look at every example at 1440, 768 and 390 wide, the empty one too. Nothing may be cut off or overlap.
   `node .claude/skills/run-civ7-ui/driver.js all <name>` takes the pictures and says which texts don't fit.
5. Take a new `today.png` (and `today-phone.png`) with the same driver. [Its page](.claude/skills/run-civ7-ui/SKILL.md) shows how.
6. `node studio/check.js`, commit, push. Tell the designer what differs from the drawing, and why.

`map-editor` and `lobby-card` are built in `civ7-saves` (`mapeditor/assets/` and `save/imagegen.go`). Bring a new `today.png` here afterwards.

## Checks

- `node studio/check.js` checks all files the way the bot does, and more. It has to end with "are fine". Notes are only hints.
- `node studio/check.js --fix` brings files into the tidy form that `index.html` writes, and adds new messages and pages to `studio/list.js`. That file keeps its order, because `index.html` shows everything in that order.
- After a change to `studio/`, play the tour through `index.html` (click, type, undo, drag, save): `node .claude/skills/run-civ7-ui/driver.js -q .claude/skills/run-civ7-ui/smoke.txt`. Try what it doesn't cover with [the driver](.claude/skills/run-civ7-ui/SKILL.md), too.

## Message files

One file per message, `messages/<id>.js`, holding `message("<id>", {…});` with plain JSON inside. `colors.js` holds the named colors, `shared.js` texts that several messages use. An unknown key is an error.

| Key | Meaning |
|---|---|
| `name`, `group`, `shown` | For `index.html` only: name, group in the list, when it is shown |
| `color` | Name from `colors.js`, `#RRGGBB`, or `"{state}"` if the bot chooses |
| `content` | Text of a message without a card. Such a file has no `title`, `text`, `blocks` or `footer` |
| `title`, `text`, `image`, `footer` | Parts of the card |
| `blocks` | List of `{title, text, side_by_side, if, each, hidden}` |
| `buttons` | List of rows. Each entry is `{button, text, color, icon}` or `{menu, text, option, hint}`; colors are `blue`, `gray`, `green`, `red`; a menu needs a row of its own |
| `parts` | Texts for values, see below |

- `{name}` is a value from the bot, or a part. Which values there are shows in `examples/<id>.js`; a new one has to come from the bot.
- A part is `{text, between, none, cases}`. For a list, `text` is written once per entry, joined by `between`; in a list of plain texts the entry is `{item}`. For a single value, `text` is written if there is something and `none` if it is empty, false or 0. `cases` has one text per value, such as `yes`/`no` or `ban`/`pick`.
- Inside a part, its own name means the plain value from the bot.
- `if` shows a block only if that value is there. `each` repeats a block for every entry of a list. `hidden` takes it out.
- A part of the message goes before a shared one of the same name. A shared part catches every value with its name, so give shared parts names that nothing else has.
- An empty block is left out. What is too long for Discord gets cut, and `index.html` says so.

## What belongs together

- `studio/render.js` and `civ7-core/internal/design` do the same thing in two languages. Change both, then run `go test ./internal/bot -run Example` in `civ7-core`: it compares every example.
- The examples come from tests in the core that play made-up matches. Never write them by hand and never use real players. To renew them, in `civ7-core`:
  `go test ./internal/bot ./internal/web -run Examples -args -examples=<this folder>`, then here `node studio/check.js --fix`.
- The names of buttons and menus (`"button": "leave"`) and of values are what the bot looks for. Texts can change freely, these names can't.

## Giving it to the bot

The bot uses a fixed version of this repo. Work on `main` changes nothing for players.

1. `node studio/check.js` passes, everything is committed and pushed.
2. `git tag vX.Y.Z` and `git push origin vX.Y.Z`. Never move or reuse a tag.
3. In `civ7-core`: `go get github.com/SCBmbry/civ7-ui@vX.Y.Z`, `go mod tidy`, run its tests, rebuild the bot.

To try something out for real without that, start a test bot with `CIV7_UI_DIR` set to this folder. A saved change shows in the next message or page. If a file has a mistake in it, the bot keeps the last good version and says so in its log.

`TestBotEmbedGoldenDigests` in the core notices every change of a message. If the change is what the designer wanted, renew its values in the same commit that takes over the new version.
