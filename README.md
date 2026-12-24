# How the Civ VII Match Bot looks

Everything people see of the bot is in here: its Discord messages, its web pages and its pictures. You don't have to write any code.

## Once, at the start

1. Install [GitHub Desktop](https://desktop.github.com) and sign in.
2. Choose **File → Clone repository**, pick **civ7-ui**, and remember the folder it goes to.
3. Open that folder and double-click **index.html**. It has to open in **Chrome** or **Edge**.

## Discord messages

1. Choose a message in `index.html`. It looks the way it does in Discord, with made-up players.
2. Try the examples above it. A message can look very different at the start and at the end of a match.
3. Click on anything you want to change: texts, colors, icons, buttons, order.
4. Press **Save**. The first time, the page asks for the folder: choose **civ7-ui**.

Words in braces, such as `{player}`, are filled in by the bot. You can move them, leave them out or add others.

## Web pages and pictures

These are built from your drawings.

1. Look at the page or picture in `index.html`, below "Web pages and pictures".
2. Open its folder in **wireframes** and read **notes.md**: who sees it and what has to be on it.
3. Draw how it should look, with any tool and as rough as you like. `today.png` is there to draw on.
4. Save your drawing as a picture or PDF in the same folder, for example `idea-1.png`.
5. Once it has been built, look at it in `index.html` and say what isn't right yet.

It helps to write on the drawing what matters most, and to draw a small phone version as well.

A good first task: the last column of the **tier list** is cut off.

## Handing over your work

In GitHub Desktop:

1. **Fetch origin**, and **Pull origin** if it offers that. Best done before you start.
2. At the bottom left, write a few words about what you did, such as "Shorter lobby message".
3. **Commit to main**, then **Push origin**.

You can't break anything. Every earlier version is kept, and players only see your version after it has been put into the bot.

## What can't be changed here yet

- What the bot can do. New buttons, menus and values have to be added in the bot first.
- The window for searching mementos, and most of the short one-line answers.
- The words on the page after the Steam sign-in.

Write down what you miss. Often it is quick to add.

## What is where

| Folder | What it holds |
|---|---|
| `index.html` | The page to look at everything and to change messages |
| `wireframes` | Your drawings, one folder for each page or picture |
| `messages` | The Discord messages, one file each. `index.html` writes them |
| `pages` | The web pages |
| `examples` | The made-up matches that `index.html` shows |
| `studio` | What makes `index.html` work |

The other files are for the programs. How it all works is in [AGENTS.md](AGENTS.md).
