---
title: "Claude Code 2.1.339 says Code Mode added Remote Control. Why do the docs still say you can't use it?"
description: "First compared on 2026-12-08 and checked again on 2026-12-15. The 2.1.339 release notes say Code Mode added Remote Control, /background, and /fork, while the Code Mode docs still list these as limited. This article keeps the two statements separate. It did not install or start Claude Code."
date: "2026-12-08"
article_type: explainer
tags: [claude-code, code-mode, remote-control]
pillar: workflow
content_status: keep
locale_strategy: mirrored
draft: true
faq:
  - q: "After upgrading to 2.1.339, can I use Remote Control in Code Mode?"
    a: |
      Do not conclude that from the release notes alone. The docs changelog dates 2.1.339 as December 7, 2026, and one line says: Added Remote Control, `/background` and `/fork` to Code Mode. The Code Mode docs opened on 2026-12-08 still list Remote Control, Claude in Chrome, and computer use as unavailable features. Both are official pages. This article did not open Code Mode on 2.1.339 to try Remote Control.
  - q: "Is it the same for `/background` and `/fork`?"
    a: |
      The release notes put `/background` and `/fork` in the same sentence, Added ... to Code Mode, as Remote Control. The Code Mode docs still say, under moving the session, that you can't turn the session into a background session, and that `/fork` can't start a background copy. That bullet names `/fork`. It does not name `/background`. This article does not merge the two sources into one agreed conclusion.
  - q: "If I turn Code Mode off and resume an older session, is it still refused?"
    a: |
      The two sources differ. The release notes say that resuming a Code Mode session where Code Mode is off usually moves to the ordinary tools for good instead of being refused. The Code Mode docs still warn that, with Code Mode off, Claude Code refuses to resume the session. This article did not resume a session.
  - q: "Should the November 22 Code Mode guide be rewritten to match these release notes?"
    a: |
      This article does not change that older guide. That guide recorded the resume limit from the docs opened on 2026-11-22. This article only records that the 2.1.339 release notes and the Code Mode docs opened on 2026-12-08 still disagree. For how to turn Code Mode on, and what auto mode checks, see [How to turn on Claude Code's Code Mode, and what auto mode actually checks](/en/guides/claude-code-code-mode/).
---

> First compared on 2026-12-08 (Beijing time) and checked again on 2026-12-15 (Beijing time). This article is based on Anthropic's official [changelog](https://code.claude.com/docs/en/changelog), the [CHANGELOG.md on GitHub](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md), the [English Code Mode page](https://code.claude.com/docs/en/code-mode), and the [Chinese Code Mode page](https://code.claude.com/docs/zh-CN/code-mode), opened that day. The docs changelog dates 2.1.339 as December 7, 2026. Where the text below says "that day", it means 2026-12-08. GitHub's CHANGELOG.md has the same two Code Mode lines under 2.1.339, but that section does not print a date. This article did not install or start Claude Code, did not set `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE`, did not run `claude --continue` or `claude --resume`, did not open Remote Control, and did not run `/background` or `/fork`. It compares public wording only. It does not decide which page describes runtime behavior.

On the 2026-12-15 check, the newest version in the docs changelog was 2.1.347, dated December 14, 2026. The two 2.1.339 lines were still there. Between 2.1.340 and 2.1.347, the only entries that mention Code Mode are two fixes in 2.1.340. None of them mentions a change to Remote Control, `/background`, `/fork`, or resuming. The Code Mode pages opened on 2026-12-15, in English and Chinese, still had the limitations list and resume warning quoted below. The last-modified time recorded in the pages was 2026-12-12 02:57 for English and 2026-12-12 06:33 for Chinese (Beijing time).

If you already use Code Mode, the 2.1.339 release notes can sound as if some limits are gone: Remote Control now works in Code Mode, a session can move to the background, and an old Code Mode session can be resumed after Code Mode is turned off.

But the Code Mode docs opened on 2026-12-08 and again on 2026-12-15 still have a different limitations list and resume warning.

This is not a setup tutorial. For how to turn Code Mode on, and what auto mode checks, see the existing guide [How to turn on Claude Code's Code Mode, and what auto mode actually checks](/en/guides/claude-code-code-mode/). For the tool page, see [Claude Code](/en/tool/claude-code/). This article does not edit those pages.

## Read the two official texts separately

The docs [changelog](https://code.claude.com/docs/en/changelog) says the page is generated from CHANGELOG.md on GitHub. When opened on 2026-12-08, the newest version heading was **2.1.339**, dated December 7, 2026. When opened again on 2026-12-15, the newest version was 2.1.347.

The two lines about Code Mode are:

- Added Remote Control, `/background` and `/fork` to Code Mode
- Changed resuming a Code Mode session where Code Mode is off: it usually moves to the ordinary tools for good instead of being refused

[CHANGELOG.md on GitHub](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) has the same two lines under 2.1.339.

The Code Mode feature docs do not mention 2.1.339, and they do not say these lines have been adopted. The English and Chinese pages opened on 2026-12-08 still keep the following limits.

English limitations list:

- **Resuming**: you can resume a Code Mode session only with Code Mode on. After a Code Mode session has run with a Claude subscription or a Console account, you can't resume it on a cloud provider such as Amazon Bedrock
- **Unavailable features**: you can't use [Remote Control](https://code.claude.com/docs/en/remote-control), [Claude in Chrome](https://code.claude.com/docs/en/chrome), or [computer use](https://code.claude.com/docs/en/computer-use)
- **Moving the session**: you can't move the session to the Desktop app or turn it into a [background session](https://code.claude.com/docs/en/agent-view), and `/fork` can't start a background copy

Chinese limitations list:

- **恢复会话**：只能在 Code Mode 开启的情况下恢复 Code Mode 会话。使用 Claude 订阅或 Console 账户运行过的 Code Mode 会话，无法在 Amazon Bedrock 等云服务提供商上恢复
- **不可用的功能**：无法使用 [Remote Control](https://code.claude.com/docs/zh-CN/remote-control)、[Claude in Chrome](https://code.claude.com/docs/zh-CN/chrome) 或[计算机使用](https://code.claude.com/docs/zh-CN/computer-use)
- **移动会话**：无法将会话移到 Desktop 应用，也无法将其转为[后台会话](https://code.claude.com/docs/zh-CN/agent-view)，并且 `/fork` 无法启动后台副本

The English resume warning:

> To resume a Code Mode session later, keep `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE` set to `1` when you run `claude --continue` or `claude --resume`. With Code Mode off, Claude Code refuses to resume the session. Sessions that you started without Code Mode resume without Code Mode, even with the variable set.

The Chinese resume warning:

> 如需稍后恢复 Code Mode 会话，请在运行 `claude --continue` 或 `claude --resume` 时保持 `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE` 设置为 `1`。如果 Code Mode 处于关闭状态，Claude Code 会拒绝恢复该会话。在未启用 Code Mode 的情况下启动的会话，即使设置了该变量，也会在不启用 Code Mode 的情况下恢复。

## Remote Control: the release notes say it was added, the docs still say you can't use it

The release-note line is: Added Remote Control, `/background` and `/fork` to Code Mode.

It does not say where you open Remote Control, whether every account can use it, or whether another setting is required.

The Code Mode docs still group Remote Control with Claude in Chrome and computer use under unavailable features. The English and Chinese pages agree.

So if your question is whether you can continue a Code Mode session from another device, the release notes alone do not answer yes. The feature docs still say you can't. This article did not connect Remote Control.

The same release also has other Remote Control notes, such as asking in the terminal before Remote Control turns on by default. Those notes do not mention Code Mode. Do not read them as extra proof that Code Mode supports Remote Control.

## `/background` and `/fork`: the command names do not line up

The release notes include `/background` and `/fork` in Added ... to Code Mode.

The Code Mode docs, under moving the session, say you can't turn the session into a background session, and `/fork` can't start a background copy. That bullet names `/fork`. It does not name `/background`.

Keep the statements separate:

- The release notes say these two commands were added to Code Mode.
- The feature docs still say you can't turn a Code Mode session into a background session, and they name `/fork` as unable to start a background copy.
- The feature docs do not use the name `/background` to restate the release notes.

Do not rewrite "can't turn it into a background session" as "the docs confirm `/background` works", and do not rewrite it as "the docs explicitly ban `/background`". The docs do not use that command name.

## Resume with Code Mode off: one text says usually ordinary tools, the other says refused

The release notes:

Changed resuming a Code Mode session where Code Mode is off: it usually moves to the ordinary tools for good instead of being refused

Two qualifiers matter.

- usually: not every time.
- for good: it can be read as staying on the ordinary tools from then on. The release notes do not explain the exceptions.

The Code Mode docs still say:

- Limitations list: you can resume a Code Mode session only with Code Mode on.
- Warning: with Code Mode off, Claude Code refuses to resume the session. A session started without Code Mode resumes without Code Mode, even if the variable is set later.

If you turned Code Mode off and want the earlier Code Mode session back, these two pages do not tell you which result will happen.

A cautious step that is still in the docs is this: if you want the resumed session to stay in Code Mode, keep `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE` set to `1` when you run `claude --continue` or `claude --resume`. That is the docs warning. It does not prove the release-note sentence about usually moving to the ordinary tools is wrong. It only shows that the docs still ask you to keep the switch on.

## How to read the two pages now

1. Check the version you have. The docs changelog records these two changes under 2.1.339, dated December 7, 2026. Do not apply that release-note sentence to an older version. This article did not run `claude --version`.
2. Keep the release notes and the Code Mode docs as separate records. Do not let one page overwrite the other.
3. If you need to resume and stay in Code Mode, keep the switch on, as the docs warning says. Do not assume that turning the switch off will let you continue with the ordinary tools.
4. Do not plan Remote Control or a background copy inside Code Mode from the release notes alone, unless the feature docs you open say the same thing. When opened on 2026-12-08 and on 2026-12-15, they did not.

## What this article did not check

We only opened the official pages listed above, once on 2026-12-08 and again on 2026-12-15. We did not install Claude Code, upgrade to 2.1.339, open Code Mode, resume a session, use Remote Control, or run `/background` or `/fork`. The conflict here is a wording check, not a runtime test. If the official pages have changed by the time you read this, use the pages as they are then.
