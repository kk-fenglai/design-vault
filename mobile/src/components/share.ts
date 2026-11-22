import * as Clipboard from 'expo-clipboard';
import { Platform, Share } from 'react-native';

import { toast } from '@/components/toast';

/** System share sheet; browsers without navigator.share copy the link instead and say so. */
export function shareLink({ url, title, copied }: { url: string; title: string; copied: string }) {
  if (Platform.OS === 'web' && typeof navigator !== 'undefined' && typeof navigator.share !== 'function') {
    Clipboard.setStringAsync(url)
      .then(() => toast(copied))
      .catch(() => toast(url));
    return;
  }
  Share.share({ message: Platform.OS === 'ios' ? title : `${title} ${url}`, url, title }).catch(() => {});
}

export async function copyText(text: string, done: string) {
  try {
    await Clipboard.setStringAsync(text);
    toast(done);
  } catch {
    toast(text.length > 80 ? `${text.slice(0, 80)}…` : text);
  }
}
