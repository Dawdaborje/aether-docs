---
title: "Plugin author tutorial"
description: "Build a small team task list as an Aether plugin, one short chapter at a time, from an empty folder to a working list and form."
section: plugin
status: stable
order: 11
---
# Plugin author tutorial

You will build **Tasks**, a small team task list, as a real plugin. Each chapter adds one idea and ends with
something that runs. You need about two hours for the whole path and about thirty minutes for the first four chapters.

The plugin is written in [Rhai](/guide/plugins/rhai/), a small scripting language. There is nothing to install or compile: the
plugin *is* a folder of text files. (Plugins can also be written in Rust, Go, TypeScript, JavaScript and Python; the
last chapter says where to look.)

## The chapters

| Chapter | You end with |
|---|---|
| [0. Set up](/guide/plugins/tutorial/00-set-up/) | `aether` installed, a database running, an administrator, and the dev server open in a browser |
| [1. Hello, plugin](/guide/plugins/tutorial/01-hello/) | A plugin folder you understand file by file, installed, and a command that answers |
| [2. A model](/guide/plugins/tutorial/02-a-model/) | A `task` model with its ids, and tasks you can add and list from the command line |
| [3. A list and a form](/guide/plugins/tutorial/03-list-and-form/) | A Tasks tile in the web app, a list of tasks and a form that adds one |
| [4. A detail page](/guide/plugins/tutorial/04-detail-page/) | Open a task, edit it, and read its history |
| [5. Permissions](/guide/plugins/tutorial/05-permissions/) | A role, a rule that only leads may delete, and what a member sees |
| [6. A rule](/guide/plugins/tutorial/06-rule/) | A workflow `open → doing → done`, and a finished task that is locked |
| [7. Code](/guide/plugins/tutorial/07-code/) | Functions that find overdue tasks, a button on each row, and a page of what is late |
| [8. Reacting](/guide/plugins/tutorial/08-events-and-schedule/) | An event when a task is done, a listener that notifies people, and a job every morning |
| [9. Translate and theme](/guide/plugins/tutorial/09-translate/) | The plugin's text in two languages, and how it follows the theme |
| [10. Check and ship](/guide/plugins/tutorial/10-ship/) | A clean check, built-in documentation, a smoke test, and a plugin you can hand over |
| [11. Where next](/guide/plugins/tutorial/11-next/) | Other languages, workspaces, assistants and the reference |
| [Appendix: the same plugin in Rust](/guide/plugins/tutorial/12-in-rust/) | The finished plugin written in Rust and compiled to WebAssembly, and what changes |

Every chapter has a folder with the plugin as it stands at the end of that chapter (`ch01`, `ch02`, ...), next to the
finished plugin. If you get lost, copy the next folder over yours and carry on. The code in these pages is taken from
those folders and checked against them, so it is the code that was run.

## How the chapters are written

- Each step says what to type and what you should see. Where something goes wrong on purpose, the page says so.
- Words in `code` are file names, commands or things you type.
- If a command fails, the box at the end of the chapter lists the usual causes.

When you want the full details of any file format, the reference pages are [Plugin documentation](/guide/plugins/),
[Pages and data](/guide/plugins/pages/), [Models](/guide/architecture/models/) and [Plugin commands](/guide/plugins/cli-commands/).
