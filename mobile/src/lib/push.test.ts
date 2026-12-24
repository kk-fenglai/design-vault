/// <reference types="node" />
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

import { load } from '../../scripts/render.mjs';
import { alertsOn, type Permission } from './push-state.ts';

const React = load('react');
const { Alert, AppState, Linking } = load('react-native');
const { renderToStaticMarkup } = load('react-dom/server');
const device = load('components/push-device');
const { LocaleProvider } = load('components/locale');
const { messages } = load('lib/i18n');
const { PushBridge, pushPref, turnOffPush, turnOnPush, useAlertsOn } = load('components/push');

let phone: Permission;
let answer: Permission;
let prompts = 0;
let tokensAsked = 0;
let settingsOpened = 0;
let dialogs: { body: string; buttons: { text: string; onPress?: () => void }[] }[] = [];
let onAppState: (state: string) => void = () => {};

device.pushSupported = true;
device.readPermission = async () => phone;
device.requestPermission = async () => {
  prompts++;
  return (phone = answer);
};
// No token, so nothing is sent to a server.
device.devicePushToken = async () => {
  tokensAsked++;
  return null;
};
Alert.alert = (_title: string, body: string, buttons: (typeof dialogs)[number]['buttons']) => dialogs.push({ body, buttons });
Linking.openSettings = async () => settingsOpened++;
AppState.addEventListener = (_type: string, listener: typeof onAppState) => {
  onAppState = listener;
  return { remove() {} };
};
// Rendering to a string skips effects; here they run at once, and in the bridge again only when something they depend on changed.
let ran: unknown[][] = [];
let next = 0;
React.useEffect = (effect: () => void, deps: unknown[] = [{}]) => {
  const before = ran[next];
  ran[next++] = deps;
  if (!before || deps.some((dep, i) => !Object.is(dep, before[i]))) effect();
};

const settle = () => new Promise((done) => setTimeout(done, 0));
const page = (component: unknown): string => renderToStaticMarkup(React.createElement(LocaleProvider, null, React.createElement(component)));
const shown = () => {
  const bridge = ran;
  ran = [];
  next = 0;
  const html = page(() => (useAlertsOn() ? 'on' : 'off'));
  ran = bridge;
  return html;
};
const rerender = async () => {
  next = 0;
  page(PushBridge);
  await settle();
};
const launch = async () => {
  ran = [];
  await rerender();
  await rerender();
};
const comeBack = async (permission: Permission) => {
  onAppState('background');
  phone = permission;
  onAppState('active');
  await settle();
};
const en = (key: string) => messages.en[key];

// Measured before anything else ran, while no permission has been read yet.
pushPref.set('on');
phone = 'allowed';
await launch();
const registeredAtLaunch = tokensAsked;

beforeEach(async () => {
  turnOffPush();
  pushPref.set(null);
  phone = 'unasked';
  await launch();
  prompts = settingsOpened = tokensAsked = 0;
  dialogs = [];
});

test('a launch registers once', () => assert.equal(registeredAtLaunch, 1));

test('the switch says On only when the user wants alerts and the phone allows them', () => {
  assert.equal(alertsOn('on', 'allowed'), true);
  assert.equal(alertsOn('on', 'denied'), false);
  assert.equal(alertsOn('on', 'unasked'), false);
  assert.equal(alertsOn('off', 'allowed'), false);
  assert.equal(alertsOn(null, 'allowed'), false);
  assert.equal(alertsOn('on', null), false);
});

test('the permission is read at launch', async () => {
  pushPref.set('on');
  phone = 'allowed';
  assert.equal(shown(), 'off');
  await launch();
  assert.equal(shown(), 'on');
});

test('the permission is read again when the app comes back', async () => {
  pushPref.set('on');
  await comeBack('allowed');
  assert.equal(shown(), 'on');
  await comeBack('denied');
  assert.equal(shown(), 'off');
  await comeBack('allowed');
  assert.equal(shown(), 'on');
});

test('never asked: the system prompt, no dialog of our own', async () => {
  answer = 'allowed';
  assert.equal(await turnOnPush(en), 'pushOn');
  assert.deepEqual([prompts, dialogs.length, pushPref.get(), shown()], [1, 0, 'on', 'on']);
});

test('refused in the system prompt just now: said once, not sent to Settings right away', async () => {
  answer = 'denied';
  assert.equal(await turnOnPush(en), 'pushDenied');
  assert.deepEqual([prompts, dialogs.length, pushPref.get(), shown()], [1, 0, 'off', 'off']);
});

test('refused earlier: a dialog, and Not now changes nothing', async () => {
  phone = 'denied';
  assert.equal(await turnOnPush(en), null);
  assert.deepEqual(dialogs.map((d) => [d.body, d.buttons.map((b) => b.text)]), [[en('pushDenied'), [en('pushNotNow'), 'Open Settings']]]);
  dialogs[0].buttons[0].onPress?.();
  await comeBack('allowed');
  assert.deepEqual([prompts, settingsOpened, pushPref.get(), shown()], [0, 0, null, 'off']);
});

test('refused earlier: Open Settings goes there, and On shows and registers once the phone allows it', async () => {
  phone = 'denied';
  await turnOnPush(en);
  dialogs[0].buttons[1].onPress?.();
  assert.equal(settingsOpened, 1);
  await comeBack('denied');
  assert.deepEqual([pushPref.get(), shown()], [null, 'off']);
  await comeBack('allowed');
  assert.deepEqual([pushPref.get(), shown()], ['on', 'on']);
  await rerender();
  assert.equal(tokensAsked, 1);
});

test('allowed again in Settings while the choice stayed On: this phone registers again', async () => {
  pushPref.set('on');
  phone = 'denied';
  await launch();
  tokensAsked = 0;
  await comeBack('allowed');
  await rerender();
  assert.equal(tokensAsked, 1);
  await comeBack('allowed');
  await rerender();
  assert.equal(tokensAsked, 1);
});

test('turned off in the app stays off, whatever the phone allows', async () => {
  phone = 'denied';
  await turnOnPush(en);
  dialogs[0].buttons[1].onPress?.();
  turnOffPush();
  await comeBack('allowed');
  assert.deepEqual([pushPref.get(), shown()], ['off', 'off']);
});
