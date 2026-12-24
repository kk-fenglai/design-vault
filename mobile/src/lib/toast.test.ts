/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { load } from '../../scripts/render.mjs';

const React = load('react');
const { Keyboard } = load('react-native');
const { renderToStaticMarkup } = load('react-dom/server');
const { toast, ToastHost } = load('components/toast');

const bottom = () => Number(/bottom:(\d+)px/.exec(renderToStaticMarkup(React.createElement(ToastHost)))?.[1]);

test('a toast sits above the tab bar, and above the keyboard while that is open', () => {
  toast('Code sent again');
  assert.equal(bottom(), 110);
  Keyboard.metrics = () => ({ screenX: 0, screenY: 508, width: 390, height: 336 });
  toast('Code sent again');
  assert.ok(bottom() > 336, `bottom is ${bottom()}`);
  Keyboard.metrics = () => undefined;
  toast('Code sent again');
  assert.equal(bottom(), 110);
});
