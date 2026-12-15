---
title: "Claude Code 2.1.339 说 Code Mode 加上了 Remote Control，文档为什么还写不能用？"
description: "2026-12-08 首次对照，2026-12-15 复核。2.1.339 更新说明写 Code Mode 加上了 Remote Control、/background 和 /fork，Code Mode 文档仍写这些受限。本文分开记录两处说法，没有安装或启动 Claude Code。"
date: "2026-12-08"
article_type: explainer
tags: [claude-code, code-mode, remote-control]
pillar: workflow
content_status: keep
locale_strategy: mirrored
draft: true
faq:
  - q: "升级到 2.1.339 后，Code Mode 里就能用 Remote Control 了吗？"
    a: |
      不能只凭更新说明下这个结论。文档站 changelog 把 2.1.339 标为 December 7, 2026，其中一句是：Added Remote Control, `/background` and `/fork` to Code Mode。2026-12-08 打开的 Code Mode 文档限制清单仍写：不可用的功能包括 Remote Control、Claude in Chrome 和 computer use。两处都是官方页面。本文没有在 2.1.339 里打开 Code Mode 去试 Remote Control。
  - q: "`/background` 和 `/fork` 也是同样的情况吗？"
    a: |
      更新说明把 `/background` 和 `/fork` 与 Remote Control 写在同一句 Added ... to Code Mode 里。Code Mode 文档的“移动会话”一条仍写：不能把会话变成后台会话，并且 `/fork` 无法启动后台副本。这一条点名了 `/fork`，没有写出 `/background`。本文不把这两句合成一个已经一致的结论。
  - q: "关掉 Code Mode 后再恢复旧会话，还会被拒绝吗？"
    a: |
      两处说法不同。更新说明写：恢复一个 Code Mode 已关闭的 Code Mode 会话时，通常会改用普通工具，而不是被拒绝；原句用了 usually 和 for good。Code Mode 文档的警告仍写：如果 Code Mode 处于关闭状态，Claude Code 会拒绝恢复该会话。本文没有实际恢复过会话。
  - q: "11 月 22 日那篇 Code Mode 指南要不要按这次更新说明改掉？"
    a: |
      本文不改那篇旧文。那篇按 2026-11-22 打开的文档，记录了当时的恢复限制。这次只说明 2.1.339 更新说明和 2026-12-08 打开的 Code Mode 文档仍不一致。开启方法和自动模式检查什么，仍看那篇：[Claude Code 的 Code Mode 怎么开，自动模式会检查什么](/zh/guides/claude-code-code-mode/)。
---

> 核查日：2026-12-08（北京时间）首次对照，2026-12-15（北京时间）复核。依据当天打开的 Anthropic 官方 [changelog](https://code.claude.com/docs/en/changelog)、GitHub 上的 [CHANGELOG.md](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)、[Code Mode 英文页](https://code.claude.com/docs/en/code-mode) 和 [Code Mode 中文页](https://code.claude.com/docs/zh-CN/code-mode)。文档站 changelog 把 2.1.339 标为 December 7, 2026。下文说“当天”，指 2026-12-08。GitHub 上的 CHANGELOG.md 同一版本有同样两句，但那一段没有写日期。本文没有安装或启动 Claude Code，没有设置 `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE`，没有执行 `claude --continue` 或 `claude --resume`，没有打开 Remote Control，也没有运行 `/background` 或 `/fork`。下面只对照公开文字，不裁决哪一页代表运行时行为。

2026-12-15 复核时，文档站 changelog 的最新版本是 2.1.347，日期 December 14, 2026。2.1.339 的这两句仍在。2.1.340 到 2.1.347 之间，提到 Code Mode 的只有 2.1.340 的两条修复，没有再写 Remote Control、`/background`、`/fork` 或恢复会话的变化。2026-12-15 打开的 Code Mode 中英文页，限制清单和恢复警告仍是下文引用的说法。页面内记录的最后修改时间是英文页 2026-12-12 02:57、中文页 2026-12-12 06:33（北京时间）。

如果你已经在用 Code Mode，2.1.339 的更新说明容易让人以为有几处限制已经放开：Code Mode 里可以用 Remote Control，可以把会话放到后台，关掉 Code Mode 后也能再恢复旧会话。

但 2026-12-08 和 2026-12-15 打开的 Code Mode 文档，限制清单和恢复警告仍是另一套说法。

这不是一篇开启教程。开启步骤、自动模式检查什么，见已有指南 [Claude Code 的 Code Mode 怎么开，自动模式会检查什么](/zh/guides/claude-code-code-mode/)。工具简介见 [Claude Code](/zh/tool/claude-code/)。本文不改这些旧文。

## 两处官方文字，先分开抄下来

文档站的 [changelog](https://code.claude.com/docs/en/changelog) 写明，这一页由 GitHub 上的 CHANGELOG.md 生成。2026-12-08 打开时，最新版本标题是 **2.1.339**，日期是 December 7, 2026。2026-12-15 再打开时，最新版本已是 2.1.347。

和 Code Mode 直接相关的两句是：

- Added Remote Control, `/background` and `/fork` to Code Mode
- Changed resuming a Code Mode session where Code Mode is off: it usually moves to the ordinary tools for good instead of being refused

GitHub 上的 [CHANGELOG.md](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) 在 2.1.339 下有同样两句。

Code Mode 的功能文档没有写 2.1.339，也没有写这两句已经被文档采纳。2026-12-08 打开的英文页和中文页，限制清单仍保留下面这些句子。

英文限制清单：

- **Resuming**: you can resume a Code Mode session only with Code Mode on. After a Code Mode session has run with a Claude subscription or a Console account, you can't resume it on a cloud provider such as Amazon Bedrock
- **Unavailable features**: you can't use [Remote Control](https://code.claude.com/docs/en/remote-control), [Claude in Chrome](https://code.claude.com/docs/en/chrome), or [computer use](https://code.claude.com/docs/en/computer-use)
- **Moving the session**: you can't move the session to the Desktop app or turn it into a [background session](https://code.claude.com/docs/en/agent-view), and `/fork` can't start a background copy

中文限制清单：

- **恢复会话**：只能在 Code Mode 开启的情况下恢复 Code Mode 会话。使用 Claude 订阅或 Console 账户运行过的 Code Mode 会话，无法在 Amazon Bedrock 等云服务提供商上恢复
- **不可用的功能**：无法使用 [Remote Control](https://code.claude.com/docs/zh-CN/remote-control)、[Claude in Chrome](https://code.claude.com/docs/zh-CN/chrome) 或[计算机使用](https://code.claude.com/docs/zh-CN/computer-use)
- **移动会话**：无法将会话移到 Desktop 应用，也无法将其转为[后台会话](https://code.claude.com/docs/zh-CN/agent-view)，并且 `/fork` 无法启动后台副本

英文页的恢复警告：

> To resume a Code Mode session later, keep `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE` set to `1` when you run `claude --continue` or `claude --resume`. With Code Mode off, Claude Code refuses to resume the session. Sessions that you started without Code Mode resume without Code Mode, even with the variable set.

中文页的恢复警告：

> 如需稍后恢复 Code Mode 会话，请在运行 `claude --continue` 或 `claude --resume` 时保持 `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE` 设置为 `1`。如果 Code Mode 处于关闭状态，Claude Code 会拒绝恢复该会话。在未启用 Code Mode 的情况下启动的会话，即使设置了该变量，也会在不启用 Code Mode 的情况下恢复。

## Remote Control：更新说明写加上了，文档仍写不能用

更新说明的原句是：Added Remote Control, `/background` and `/fork` to Code Mode。

它没有写从哪个入口打开 Remote Control，也没有写是否所有账号都能用，或是否还要额外设置。

Code Mode 文档的“不可用的功能”仍把 Remote Control 和 Claude in Chrome、computer use 列在一起，写成不能用。中英文页一致。

所以，如果你的问题是“我能不能在 Code Mode 会话里用另一台设备接着干”，现在不能用更新说明单独回答“能”。功能文档还在说不能。本文没有连上 Remote Control。

同一版更新说明还有别的 Remote Control 条目，例如启动前先在终端询问是否默认打开。那些条目没有写 Code Mode。不要把它们读成 Code Mode 已经支持 Remote Control 的补充证明。

## `/background` 和 `/fork`：命令名不完全对齐

更新说明把 `/background` 和 `/fork` 写进了 Added ... to Code Mode。

Code Mode 文档的“移动会话”写的是：不能把会话变成后台会话，并且 `/fork` 无法启动后台副本。它点名了 `/fork`，没有在这一条里写出 `/background`。

因此只能分开记：

- 更新说明写，把这两个命令加到了 Code Mode。
- 功能文档仍说不能把 Code Mode 会话变成后台会话，并点名 `/fork` 不能启动后台副本。
- 功能文档没有用 `/background` 这个名字复述更新说明。

不要把“不能变成后台会话”直接改写成“`/background` 已被文档确认可用”，也不要改写成“文档已经点名禁止 `/background`”。文档没写这个命令名。

## 关掉 Code Mode 后恢复：一个写通常改用普通工具，一个写拒绝

更新说明：

Changed resuming a Code Mode session where Code Mode is off: it usually moves to the ordinary tools for good instead of being refused

这里有两个限定词。

- usually：通常。不是“每一次”。
- for good：可以读成此后一直用普通工具。更新说明没有解释例外是什么。

Code Mode 文档仍写：

- 限制清单：只能在 Code Mode 开启的情况下恢复 Code Mode 会话。
- 警告：如果 Code Mode 处于关闭状态，Claude Code 会拒绝恢复该会话。当初没开 Code Mode 的会话，即使后来设置了这个变量，也会在不开 Code Mode 的情况下恢复。

如果你关掉了 Code Mode，又想找回之前的 Code Mode 会话，这两页不能告诉你一定会发生哪一种结果。

比较稳妥、而且仍是文档原文的做法是：如果你希望恢复后仍按 Code Mode 继续，继续在运行 `claude --continue` 或 `claude --resume` 时保持 `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE` 为 `1`。这是文档警告里的要求。它不能证明更新说明里的“通常改用普通工具”是错的，只说明文档还要求保留这个开关。

## 现在怎么读这两页

1. 先看你装的版本。文档站 changelog 把这两处变化记在 2.1.339，日期 December 7, 2026。更早的版本不能套用这句更新说明。本文没有运行 `claude --version`。
2. 把更新说明和 Code Mode 文档分开记。不要用其中一页覆盖另一页。
3. 需要继续按 Code Mode 恢复会话时，按文档警告保留开关。不要假设关掉开关后一定能用普通工具接着恢复。
4. 不要按更新说明去安排 Code Mode 里的 Remote Control 或后台副本，除非你打开的功能文档已经改成同一说法。2026-12-08 和 2026-12-15 打开时，它都还没有。

## 本文没有做哪些核验

我们只打开了上面列出的官方页面，2026-12-08 一次，2026-12-15 又复核一次。没有安装 Claude Code，没有升级到 2.1.339，没有打开 Code Mode，没有恢复会话，没有使用 Remote Control，也没有运行 `/background` 或 `/fork`。文中的冲突是文字核对，不是一次实测。若你阅读时官方页已经改了，以当时的页面为准。
