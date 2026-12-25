---
name: run-civ7-ui
description: Run, drive, test and screenshot index.html (the page where the designer changes Discord messages) and the web pages of civ7-ui, without a window. Use it to take pictures of a page or a message with every example on a computer, a tablet and a phone, to see what is cut off or overlaps, to try a change to studio/ (click, type, undo, drag, save), or to renew a today.png.
---

`civ7-ui` is a folder of files that open with a double-click: `index.html`, where a designer looks at everything
and changes Discord messages, and the web pages in `pages/`. There is nothing to build or to start. The driver in
this folder opens them in Edge or Chrome without a window, exactly as a double-click does, and works them.

All paths are relative to the root of the repo. Everything here ran on Windows 11, in Git Bash and in
PowerShell 5.1. Nobody has tried it on Linux or a Mac yet.

## Prerequisites

Node (tried with 24), and Edge or Chrome. No packages. On the PC with the folder `E:\civ7`, Node is there but not on
the PATH, so start every command with this:

```bash
export PATH="/e/Tools/node/node-v24.24.0-win-x64:$PATH"
```

In PowerShell that is `$env:PATH = "E:\Tools\node\node-v24.24.0-win-x64;$env:PATH"`.

## Run (agent path)

### Pictures of every example

```bash
node .claude/skills/run-civ7-ui/driver.js all overlay queue
```

This takes a page or a message with each of its examples: pages at 1440, 768 and 390 wide, the overlay (it is for
OBS) at 1920 and 800, messages as on a computer and on a phone. `all` without a name takes the four pages, in 8 s.
Below a picture stands what people can't read there: text that is cut off, outside of the window, only there after
scrolling sideways, or on top of other text.

**Look at the pictures**, too. The driver only knows about text. It doesn't see a missing style or an ugly gap.
They are in `.claude/skills/run-civ7-ui/out/`, which Git ignores.

### Work the page

```bash
node .claude/skills/run-civ7-ui/driver.js <<'EOF'
page queue/1
click Queue Channel
fill Title = Where to look
press Ctrl+Z
press Ctrl+Y
picture queue.png
click Save
click Choose the folder
EOF
```

The same in PowerShell:

```powershell
@'
page queue/1
click Queue Channel
fill Title = Where to look
picture queue.png
'@ | node .claude/skills/run-civ7-ui/driver.js
```

After each command it prints the lines on the page that weren't there before. "Save" writes into a folder that only
exists for the driver: it prints what changed, and puts the file into `out/saved/`. The files of the repo stay as
they are. The exit code is 1 if a command can't be done, an `expect` fails or the page reports an error.

```text
page [PLACE] [WxH]      a place in index.html: match/3 (the fourth example), page/overlay/0, picture/map-editor,
                        colors, shared, or nothing for the overview; or a page alone:
                        pages/overlay.html?example=2. The window is 1440x900 if nothing else is said
click TEXT              a button, link or text; "TEXT #2" is the second one with that text
fill NAME = TEXT        a field, or a color such as #ff0000; "fill NAME =" empties it
choose NAME = ENTRY     an entry of a menu
drag TEXT > TEXT        puts the first one behind the second, with < in front of it
press KEY               a letter, Enter, Tab, Escape or Delete, also with Ctrl+ or Shift+
picture FILE [PART]     the window, the whole "page", or a part such as .stage; a bare name goes to out/, one with
                        a slash to that place in the repo
text                    everything on the page again
misfits [PART]          what people can't read, as above
js CODE                 runs a script in the page
expect TEXT, never TEXT stops if TEXT isn't in what the last command printed, or if it is
# ...                   a comment
```

After a change to `studio/` or `pages/`, play the tour through everything that can be done. It takes 8 s, and `-q`
prints nothing but the end or the failure. It is also the best place to copy from:

```bash
node .claude/skills/run-civ7-ui/driver.js -q .claude/skills/run-civ7-ui/smoke.txt
```

### Renew a today.png

```bash
node .claude/skills/run-civ7-ui/driver.js <<'EOF'
page pages/leaderboard.html?example=1 1440x900
picture wireframes/leaderboard/today.png
page pages/leaderboard.html?example=1 390x844
picture wireframes/leaderboard/today-phone.png page
EOF
```

## Run (human path)

Double-click `index.html`. For a page alone, open `pages/overlay.html` the same way.

## Test

```bash
node studio/check.js
```

It checks all files the way the bot does and has to end with "are fine".

## Gotchas

- **What doesn't fit today:** the last column of the tier list at every width, and the last three of the leaderboard
  on a phone. The tier list is the designer's first task (`README.md`), so leave it to them.
- **`fetch` and `import` fail here, and that is right.** They fail for the designer as well, because the page is a
  file. The error says "blocked by CORS policy".
- **Typing for a while is one step.** What goes into the same field within 1.5 seconds, `Ctrl+Z` takes back at once.
- **A text can be there twice,** in the message in the middle and in the list on the right. Then `click` wants to
  know which: `#1` is the one in the message.
- **A green background means see-through.** The overlay lies over the game, so its own background has to stay empty.
- **PowerShell 5.1 pipes only plain letters.** `José` arrives as `Jos?`. Put such a script into a file and give the
  file as an argument.

## Troubleshooting

- **`node: command not found`:** see Prerequisites.
- **`choose one of these by adding its number: #1 main: ... | #2 aside: ...`:** more than one thing has that text.
- **`"Save" is switched off`:** nothing has been changed yet, or the change came to the same text.
- **`A file can't be read`:** a file in `messages/` or `examples/` has a typing mistake. `node studio/check.js` says where.
