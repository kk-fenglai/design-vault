import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

import { ErrorState } from '@/components/states';
import { color } from '@/theme';

export function LiveFrame({ uri, title }: { uri: string; title: string }) {
  const [state, setState] = useState<'loading' | 'shown' | 'failed'>('loading');
  if (state === 'failed') return <ErrorState onRetry={() => setState('loading')} />;
  return (
    <View style={{ flex: 1 }}>
      <WebView
        source={{ uri }}
        style={{ flex: 1 }}
        accessibilityLabel={title}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        onLoad={() => setState((s) => (s === 'loading' ? 'shown' : s))}
        onError={() => setState('failed')}
        onHttpError={() => setState('failed')}
      />
      {state === 'loading' ? <ActivityIndicator color={color.accent} style={StyleSheet.absoluteFill} /> : null}
    </View>
  );
}
