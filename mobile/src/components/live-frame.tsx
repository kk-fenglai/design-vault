import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

import { color } from '@/theme';

export function LiveFrame({ uri, title }: { uri: string; title: string }) {
  const [loading, setLoading] = useState(true);
  return (
    <View style={{ flex: 1 }}>
      <WebView
        source={{ uri }}
        style={{ flex: 1 }}
        accessibilityLabel={title}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        onLoadEnd={() => setLoading(false)}
      />
      {loading ? <ActivityIndicator color={color.accent} style={StyleSheet.absoluteFill} /> : null}
    </View>
  );
}
