import type { ItemSummary } from '@site/types';
import { Image } from 'expo-image';
import { View, type ViewStyle } from 'react-native';

import { coverUrl } from '@/lib/api';
import { color } from '@/theme';

/** 16:10 cover image with a neutral placeholder while it loads. */
export function Cover({ item, radius, style }: { item: Pick<ItemSummary, 'id' | 'cover' | 'coverType'>; radius: number; style?: ViewStyle }) {
  const uri = coverUrl(item);
  return (
    <View style={[{ aspectRatio: 16 / 10, borderRadius: radius, overflow: 'hidden', backgroundColor: color.coverBg }, style]}>
      {uri ? <Image source={{ uri }} style={{ width: '100%', height: '100%' }} contentFit="cover" transition={150} /> : null}
    </View>
  );
}
