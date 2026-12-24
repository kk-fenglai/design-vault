/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { messages } from './i18n.ts';

test('the terms and the privacy notice are only named in the website texts', () => {
  const named = Object.entries(messages).flatMap(([locale, texts]) =>
    Object.entries(texts)
      .filter(([, text]) => /条款|隐私|\b(terms|privacy)\b/i.test(text))
      .map(([key, text]) => `${locale}.${key}: ${text}`),
  );
  assert.deepEqual(named, [], 'use site.login / site.privacy / site.terms from useT()');
});
