import { createElement } from 'react';
import { View } from 'react-native';

/** react-native-webview has no web build; the browser gets a sandboxed iframe, as on the website. */
export function LiveFrame({ uri, title }: { uri: string; title: string }) {
  return (
    <View style={{ flex: 1 }}>
      {createElement('iframe', {
        src: uri,
        title,
        sandbox: 'allow-scripts allow-forms allow-popups allow-modals allow-pointer-lock',
        allow: 'autoplay; fullscreen',
        style: { position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, background: '#fff' },
      })}
    </View>
  );
}
