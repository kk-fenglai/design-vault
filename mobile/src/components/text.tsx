import { Text as RNText, type TextProps } from 'react-native';

import { color, font } from '@/theme';

export function Text({ weight = 'regular', style, ...props }: TextProps & { weight?: keyof typeof font }) {
  return <RNText {...props} style={[{ fontFamily: font[weight], color: color.ink }, style]} />;
}
