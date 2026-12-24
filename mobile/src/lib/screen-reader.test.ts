/// <reference types="node" />
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

import { load } from '../../scripts/render.mjs';

const React = load('react');
const { AccessibilityInfo, Platform } = load('react-native');
const { renderToStaticMarkup } = load('react-dom/server');
const { LocaleProvider } = load('components/locale');
const { Button, ErrorText } = load('components/form');
const { CrashState, ErrorState, OfflineBanner } = load('components/states');
const { HeartButton } = load('components/template-card');
const { savedStore } = load('components/saved');
const { toast } = load('components/toast');

// The app's own router decides what is focused, and throws outside a route.
const focus = load('../node_modules/expo-router/build/react-navigation/core/useIsFocused.js');
load('expo-router').useIsFocused = focus.useIsFocused;

let said: [string, unknown][] = [];
AccessibilityInfo.announceForAccessibilityWithOptions = (message: string, options: unknown) => said.push([message, options]);
// Rendering to a string skips effects; here they run at once, which is all an announcement needs.
React.useEffect = (effect: () => void) => effect();
React.useEffectEvent = (event: unknown) => event;
beforeEach(() => {
  said = [];
  Platform.OS = 'ios';
});

const screen = (focused: boolean, component: unknown, props: object = {}) => React.createElement(focus.IsFocusedContext.Provider, { value: focused }, React.createElement(component, props));
const page = (...children: unknown[]): string => renderToStaticMarkup(React.createElement(LocaleProvider, null, ...children));
const render = (component: unknown, props: object = {}) => page(screen(true, component, props));
const labels = (html: string) => [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]);
const texts = () => said.map(([message]) => message);

test('the iPhone reads out results, after whatever it is saying', () => {
  toast('Prompt copied');
  assert.deepEqual(said, [['Prompt copied', { queue: true }]]);
});

test('errors and the offline notice are read out when they appear', () => {
  render(ErrorText, { message: 'Wrong code' });
  render(ErrorText, { message: null });
  render(OfflineBanner);
  render(ErrorState);
  render(ErrorState, { busy: true });
  assert.deepEqual(texts(), ['Wrong code', 'Offline. Showing the templates saved from your last visit.', 'Could not load templates.']);
});

test('two tabs showing the same message say it once', () => {
  page(screen(true, OfflineBanner), screen(false, OfflineBanner));
  page(screen(false, ErrorState), screen(true, ErrorState));
  page(screen(true, ErrorText, { message: 'No account' }), screen(false, ErrorText, { message: 'No account' }));
  assert.deepEqual(texts(), ['Offline. Showing the templates saved from your last visit.', 'Could not load templates.', 'No account']);
});

test('the crash screen, which is outside every route, still shows and is read out', () => {
  assert.throws(() => page(React.createElement(OfflineBanner)), /focus context/);
  assert.match(page(React.createElement(CrashState, { onRetry: () => {} })), /Try again/);
  assert.equal(texts().length, 1);
  assert.match(texts()[0], /Something went wrong in the app/);
});

test('elsewhere the live region of the toast does it, so nothing is said twice', () => {
  Platform.OS = 'android';
  toast('Prompt copied');
  assert.deepEqual(said, []);
});

test('a busy button keeps its name', () => {
  assert.deepEqual(labels(render(Button, { label: 'Unlock', busy: true, onPress: () => {} })), ['Unlock']);
  assert.deepEqual(labels(render(ErrorState, { onRetry: () => {}, busy: true })), ['Try again']);
});

test('the heart says whether the template is saved', () => {
  const item = { id: 'aaa' };
  savedStore.set([]);
  assert.deepEqual(labels(render(HeartButton, { item })), ['Save']);
  savedStore.set([{ item, savedAt: '' }]);
  assert.deepEqual(labels(render(HeartButton, { item })), ['Saved']);
});
