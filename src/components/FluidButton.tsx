import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Animated, {
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { useOrganicTheme } from '@/hooks/use-organic-theme';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedSvg = Animated.createAnimatedComponent(Svg);

interface FluidButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  style?: ViewStyle;
  disabled?: boolean;
}

function generateBlobPath(
  width: number,
  height: number,
  phase: number,
  amplitude: number,
  frequency: number
): string {
  'worklet';
  if (width <= 0 || height <= 0) return '';

  const cx = width / 2;
  const cy = height / 2;

  // Base ellipse radii (soft pill shape)
  const baseRx = width / 2 - 4;
  const baseRy = height / 2 - 4;

  const points: { x: number; y: number }[] = [];
  const numPoints = 64;

  for (let i = 0; i < numPoints; i++) {
    const angle = (i / numPoints) * Math.PI * 2;

    // Elliptical base
    let r = 1 / Math.sqrt((Math.cos(angle) / baseRx) ** 2 + (Math.sin(angle) / baseRy) ** 2);

    // Add organic wave perturbation (multiple frequencies for richer movement)
    const wave1 = Math.sin(phase + angle * frequency) * amplitude;
    const wave2 = Math.sin(phase * 1.3 + angle * (frequency * 0.7)) * (amplitude * 0.6);
    const wave3 = Math.sin(phase * 0.8 - angle * (frequency * 1.4)) * (amplitude * 0.4);

    r += wave1 + wave2 + wave3;

    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    points.push({ x, y });
  }

  // Build smooth closed path using quadratic curves for organic feel
  let d = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < points.length; i++) {
    const p0 = points[(i - 1 + points.length) % points.length];
    const p1 = points[i];
    const p2 = points[(i + 1) % points.length];

    const cpx = (p0.x + p2.x) / 2;
    const cpy = (p0.y + p2.y) / 2;

    d += ` Q ${p1.x} ${p1.y} ${cpx} ${cpy}`;
  }

  d += ' Z';
  return d;
}

export function FluidButton({
  title,
  onPress,
  variant = 'primary',
  style,
  disabled = false,
}: FluidButtonProps) {
  const { colors } = useOrganicTheme();
  const [size, setSize] = useState({ width: 0, height: 0 });

  const phase = useSharedValue(0);
  const scale = useSharedValue(1);

  const accentColor = variant === 'primary' ? colors.primary : colors.secondary;
  const strokeColor = colors.waveStroke;

  // Gentle continuous wave animation
  useEffect(() => {
    phase.value = withRepeat(
      withTiming(Math.PI * 2, {
        duration: 6200,
        easing: Easing.linear,
      }),
      -1,
      false
    );
  }, [phase]);

  const animatedProps = useAnimatedProps(() => {
    const amplitude = Math.min(size.height, size.width) * 0.065;
    const frequency = 2.8;

    return {
      d: generateBlobPath(size.width, size.height, phase.value, amplitude, frequency),
    };
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.94, { damping: 18, stiffness: 280 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 14, stiffness: 220 });
  };

  const handlePress = () => {
    if (!disabled) {
      onPress();
    }
  };

  const buttonHeight = 64;

  return (
    <Pressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[styles.pressable, style]}
    >
      <Animated.View
        style={[
          styles.container,
          {
            minHeight: buttonHeight,
            backgroundColor: colors.surface,
            opacity: disabled ? 0.6 : 1,
          },
          animatedStyle,
        ]}
        onLayout={(e) => {
          const { width, height } = e.nativeEvent.layout;
          if (width !== size.width || height !== size.height) {
            setSize({ width, height });
          }
        }}
      >
        {size.width > 0 && size.height > 0 && (
          <AnimatedSvg
            width={size.width}
            height={size.height}
            style={StyleSheet.absoluteFill}
            viewBox={`0 0 ${size.width} ${size.height}`}
          >
            <AnimatedPath
              animatedProps={animatedProps}
              fill={accentColor}
              stroke={strokeColor}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          </AnimatedSvg>
        )}

        <View style={styles.labelContainer} pointerEvents="none">
          <Text
            style={[
              styles.label,
              {
                color: variant === 'primary' ? colors.buttonText : colors.text,
                fontSize: 17,
                fontWeight: '600',
                letterSpacing: 0.2,
              },
            ]}
          >
            {title}
          </Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    borderRadius: 999,
    overflow: 'visible',
  },
  container: {
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    overflow: 'hidden',
    position: 'relative',
  },
  labelContainer: {
    position: 'relative',
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  label: {
    textAlign: 'center',
  },
});
