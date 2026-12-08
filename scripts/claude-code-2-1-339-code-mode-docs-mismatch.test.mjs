// Editorial/build regressions only. No Claude Code install, login, or paid API calls.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import yaml from 'js-yaml';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const slug = 'claude-code-2-1-339-code-mode-docs-mismatch';
const source = lang => read('src/content/guides' + (lang === 'en' ? '-en' : '') + '/' + slug + '.md');
const fm = text => yaml.load(text.match(/^---\n([\s\S]*?)\n---/)[1]);
const officialLinks = text => [...new Set([...text.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(([, url]) => url))].sort();

const OFFICIAL = [
  'https://code.claude.com/docs/en/agent-view',
  'https://code.claude.com/docs/en/changelog',
  'https://code.claude.com/docs/en/chrome',
  'https://code.claude.com/docs/en/code-mode',
  'https://code.claude.com/docs/en/computer-use',
  'https://code.claude.com/docs/en/remote-control',
  'https://code.claude.com/docs/zh-CN/agent-view',
  'https://code.claude.com/docs/zh-CN/chrome',
  'https://code.claude.com/docs/zh-CN/code-mode',
  'https://code.claude.com/docs/zh-CN/computer-use',
  'https://code.claude.com/docs/zh-CN/remote-control',
  'https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md',
].sort();

test('bilingual 2.1.339 Code Mode mismatch drafts share metadata and official links', () => {
  const zh = source('zh');
  const en = source('en');
  const a = fm(zh);
  const b = fm(en);
  for (const key of ['date', 'article_type', 'pillar', 'content_status', 'locale_strategy', 'draft', 'tags']) {
    assert.deepEqual(a[key], b[key]);
  }
  assert.equal(a.date, '2026-12-08');
  assert.equal(a.article_type, 'explainer');
  assert.equal(a.draft, true);
  assert.equal(a.locale_strategy, 'mirrored');
  assert.equal(a.faq.length, 4);
  assert.equal(b.faq.length, 4);
  assert.deepEqual(officialLinks(zh), officialLinks(en));
  assert.deepEqual(officialLinks(zh), OFFICIAL);
  for (const lang of ['zh', 'en']) {
    const text = source(lang);
    assert.ok(!text.includes('](/' + (lang === 'zh' ? 'en' : 'zh') + '/'), 'internal links keep the reader locale');
    assert.ok(!text.includes(lang === 'zh' ? '审阅稿' : 'Review draft'));
  }
});

test('both languages keep the changelog and docs wording separate', () => {
  for (const lang of ['zh', 'en']) {
    const text = source(lang);
    assert.ok(text.includes('Added Remote Control, `/background` and `/fork` to Code Mode'));
    assert.ok(text.includes('it usually moves to the ordinary tools for good instead of being refused'));
    assert.ok(text.includes("you can't use"));
    assert.ok(text.includes('Remote Control'));
    assert.ok(text.includes("`/fork` can't start a background copy") || text.includes('`/fork` 无法启动后台副本'));
    assert.ok(text.includes('Claude Code refuses to resume the session'));
    assert.ok(text.includes('会拒绝恢复该会话'));
    assert.ok(text.includes('December 7, 2026'));
    assert.match(text, lang === 'zh' ? /没有安装或启动 Claude Code/ : /did not install or start Claude Code/);
    assert.match(text, lang === 'zh' ? /不裁决哪一页代表运行时行为/ : /does not decide which page describes runtime behavior/);
  }
});
