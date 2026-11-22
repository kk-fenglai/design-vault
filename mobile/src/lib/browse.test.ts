/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { ItemSummary } from '@site/types';

import { categoryTabs, newestDate, pickTemplates, unseenCount, visibleItems, type Browse } from './browse.ts';
import { categoryEn, itemText } from './i18n.ts';

function item(over: Partial<ItemSummary> & Pick<ItemSummary, 'id'>): ItemSummary {
  return {
    title: over.id,
    description: '',
    scope: 'section',
    category: 'Hero 首屏',
    tags: [],
    kind: 'html',
    status: 'published',
    featured: false,
    views: 0,
    createdAt: '2026-11-01T00:00:00.000Z',
    hasPrompt: true,
    hasSource: true,
    ...over,
  };
}

const items = [
  item({ id: 'hero-old', createdAt: '2026-10-01T00:00:00.000Z', views: 50 }),
  item({ id: 'pricing', category: '价格表', createdAt: '2026-11-10T00:00:00.000Z', views: 5, featured: true }),
  item({ id: 'shop', scope: 'site', category: '电商', createdAt: '2026-11-20T00:00:00.000Z', views: 10, title: 'Nordic store', titleZh: '北欧商店', tags: ['Minimal'], tagsZh: ['极简'] }),
];
const all: Browse = { type: 'all', category: null, sort: 'newest', query: '' };
const ids = (b: Partial<Browse>) => visibleItems(items, { ...all, ...b }, categoryEn).map((i) => i.id);
const categoriesOf = (s: 'section' | 'site') => (s === 'section' ? ['Hero 首屏', '价格表', '页脚'] : ['电商', 'AI']);

test('type chips filter by scope and featured', () => {
  assert.deepEqual(ids({ type: 'section' }), ['pricing', 'hero-old']);
  assert.deepEqual(ids({ type: 'site' }), ['shop']);
  assert.deepEqual(ids({ type: 'featured' }), ['pricing']);
});

test('category tab filters by category or by whole scope', () => {
  assert.deepEqual(ids({ type: 'section', category: '价格表' }), ['pricing']);
  assert.deepEqual(ids({ category: 'site' }), ['shop']);
});

test('sorts: featured first, newest, most viewed', () => {
  assert.deepEqual(ids({ sort: 'featured' }), ['pricing', 'shop', 'hero-old']);
  assert.deepEqual(ids({ sort: 'newest' }), ['shop', 'pricing', 'hero-old']);
  assert.deepEqual(ids({ sort: 'popular' }), ['hero-old', 'shop', 'pricing']);
});

test('featured sort puts chosen interests after featured picks', () => {
  const liked = new Set(['Hero 首屏']);
  assert.deepEqual(visibleItems(items, { ...all, sort: 'featured' }, categoryEn, liked).map((i) => i.id), ['pricing', 'hero-old', 'shop']);
  assert.deepEqual(visibleItems(items, { ...all, sort: 'newest' }, categoryEn, liked).map((i) => i.id), ['shop', 'pricing', 'hero-old']);
});

test('onboarding picks come from chosen categories, or everything when none match', () => {
  assert.deepEqual(pickTemplates(items, new Set(['电商'])).map((i) => i.id), ['shop']);
  assert.deepEqual(pickTemplates(items, new Set(['游戏'])).map((i) => i.id), ['pricing', 'hero-old', 'shop']);
});

test('search matches English and Chinese titles, tags and category labels', () => {
  assert.deepEqual(ids({ query: 'nordic' }), ['shop']);
  assert.deepEqual(ids({ query: '北欧' }), ['shop']);
  assert.deepEqual(ids({ query: '极简' }), ['shop']);
  assert.deepEqual(ids({ query: 'pricing' }), ['pricing']);
  assert.deepEqual(ids({ query: 'e-commerce' }), ['shop']);
});

test('category tabs: scopes under All, present categories under a scope', () => {
  assert.deepEqual(categoryTabs(items, 'all', categoriesOf), ['section', 'site']);
  assert.deepEqual(categoryTabs(items, 'section', categoriesOf), ['Hero 首屏', '价格表']);
});

test('unseen count follows the stored last-seen date', () => {
  assert.equal(unseenCount(items, null), 3);
  assert.equal(unseenCount(items, '2026-11-05T00:00:00.000Z'), 2);
  assert.equal(unseenCount(items, newestDate(items)), 0);
});

test('item text falls back to English when Chinese is missing', () => {
  assert.equal(itemText(items[2], 'zh').title, '北欧商店');
  assert.deepEqual(itemText(items[2], 'zh').tags, ['极简']);
  assert.equal(itemText(items[0], 'zh').title, 'hero-old');
  assert.equal(itemText(items[2], 'en').title, 'Nordic store');
});
