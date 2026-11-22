import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Dimensions, Easing, Platform, StyleSheet, View } from 'react-native';

const COLORS = ['#7c5cff', '#ff8fb1', '#7cc4ff', '#ffcf5a', '#3ccf91'];
const COUNT = 70;

type Piece = { x: number; drift: number; rise: number; spin: number; w: number; h: number; color: string; progress: Animated.Value };

function makePieces(width: number): Piece[] {
  return Array.from({ length: COUNT }, (_, k) => ({
    x: width / 2 + (Math.random() - 0.5) * 80,
    drift: (Math.random() - 0.5) * width * 1.1,
    rise: 120 + Math.random() * 180,
    spin: (Math.random() - 0.5) * 1440,
    w: 6 + Math.random() * 6,
    h: 4 + Math.random() * 4,
    color: COLORS[k % COLORS.length],
    progress: new Animated.Value(0),
  }));
}

/** One burst from the upper third of the screen, then nothing; skipped when Reduce Motion is on. */
export function Confetti({ burst }: { burst: number }) {
  const [pieces, setPieces] = useState<Piece[] | null>(null);
  useEffect(() => {
    if (!burst) return;
    let live = true;
    let run: Animated.CompositeAnimation | null = null;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (!live || reduce) return;
      const next = makePieces(Dimensions.get('window').width);
      setPieces(next);
      run = Animated.parallel(
        next.map((p) => Animated.timing(p.progress, { toValue: 1, duration: 1600 + Math.random() * 600, easing: Easing.linear, useNativeDriver: Platform.OS !== 'web' })),
      );
      run.start(() => live && setPieces(null));
    });
    return () => {
      live = false;
      run?.stop();
    };
  }, [burst]);
  if (!pieces) return null;
  const top = Dimensions.get('window').height * 0.32;
  const fall = Dimensions.get('window').height;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {pieces.map((p, k) => (
        <Animated.View
          key={k}
          style={{
            position: 'absolute',
            left: p.x,
            top,
            width: p.w,
            height: p.h,
            backgroundColor: p.color,
            transform: [
              { translateX: p.progress.interpolate({ inputRange: [0, 1], outputRange: [0, p.drift] }) },
              // Up first, then gravity: a parabola sampled at five points.
              { translateY: p.progress.interpolate({ inputRange: [0, 0.2, 0.4, 0.7, 1], outputRange: [0, -p.rise, -p.rise * 0.8, fall * 0.35, fall] }) },
              { rotate: p.progress.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${p.spin}deg`] }) },
            ],
          }}
        />
      ))}
    </View>
  );
}
