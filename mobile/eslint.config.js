// https://docs.expo.dev/guides/using-eslint/
const fs = require('node:fs');
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

// Requests return a Result instead of throwing, so a call whose result is dropped would treat a failure as success.
const api = fs.readFileSync(require.resolve('./src/lib/api.ts'), 'utf8');
const requests = [...api.matchAll(/^export function (\w+)\(.*Promise<Result</gm)].map((m) => m[1]);
if (!requests.length) throw new Error('eslint.config.js found no request functions in src/lib/api.ts');
const call = `CallExpression[callee.name=/^(${requests.join('|')})$/]`;

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: `ExpressionStatement > ${call}, ExpressionStatement > AwaitExpression > ${call}`,
          message: 'Check .ok on the result of this request, or write "void" in front when a failure really does not matter.',
        },
        {
          selector: 'JSXAttribute[name.name="aria-pressed"]',
          message: 'React Native ignores aria-pressed on phones. Say the state in accessibilityLabel.',
        },
        {
          selector: 'Program:has(JSXIdentifier[name=/^(TextInput|Field|KeyboardAvoidingView)$/]) JSXOpeningElement[name.name=/^(ScrollView|FlatList)$/]:not(:has(JSXAttribute[name.name="keyboardShouldPersistTaps"]))',
          message: 'This screen has a text field: set keyboardShouldPersistTaps="handled", or the first tap only closes the keyboard.',
        },
        {
          // Icons, covers and circles also set a width; bars and progress lines are lower than any text.
          selector: 'ObjectExpression:not(:has(> Property[key.name="width"])) > Property[key.name="height"][value.value>=16]',
          message: 'Use minHeight: at a large text size a fixed height cuts the text off.',
        },
        {
          selector: 'JSXAttribute[name.name=/^(allowFontScaling|maxFontSizeMultiplier)$/]:not([value.expression.name="TAB_TEXT_LIMIT"])',
          message: 'Text must follow the text size set on the phone. Let the box grow instead.',
        },
        {
          // A <Link asChild> gives its Pressable the link role.
          selector: 'JSXOpeningElement[name.name="Pressable"]:not(:has(JSXAttribute[name.name="accessibilityRole"])):not(JSXElement[openingElement.name.name="Link"] > JSXElement > JSXOpeningElement)',
          message: 'Give this Pressable an accessibilityRole, or VoiceOver does not say it can be tapped.',
        },
      ],
    },
  },
]);
