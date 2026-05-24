import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FluidButton } from '@/components/FluidButton';
import { OrganicColors, BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useOrganicTheme } from '@/hooks/use-organic-theme';

export default function HomeScreen() {
  const { colors, isDark } = useOrganicTheme();
  const [lastAction, setLastAction] = useState<string>('');

  const background = isDark ? OrganicColors.dark.background : OrganicColors.light.background;

  const handleCreateTimer = () => {
    setLastAction('Create New Timer pressed — timer engine coming next');
  };

  const handleUnlockPremium = () => {
    setLastAction('Unlock Premium — will show rewarded ad or IAP');
  };

  return (
    <View style={[styles.container, { backgroundColor: background }]}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.hero}>
          <View style={styles.brandMark}>
            <View style={[styles.dot, { backgroundColor: colors.primary }]} />
            <View style={[styles.dot, { backgroundColor: colors.secondary }]} />
          </View>

          <View style={styles.titleContainer}>
            <Text style={[styles.title, { color: colors.text }]}>
              C0untD0wn
            </Text>
            <View style={styles.accentBar}>
              <View style={[styles.accentSegment, { backgroundColor: colors.primary }]} />
              <View style={[styles.accentSegment, { backgroundColor: colors.secondary }]} />
            </View>
          </View>

          <View style={styles.taglineContainer}>
            <Text style={[styles.tagline, { color: colors.textSecondary }]}>
              Beautiful timers. Zero pressure.
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <FluidButton
            title="Create New Timer"
            onPress={handleCreateTimer}
            variant="primary"
            style={styles.primaryButton}
          />

          <FluidButton
            title="Unlock Premium Styles"
            onPress={handleUnlockPremium}
            variant="secondary"
            style={styles.secondaryButton}
          />

          <View style={styles.hint}>
            <View style={[styles.hintDot, { backgroundColor: colors.secondary }]} />
            <Text style={[styles.hintText, { color: colors.textSecondary }]}>
              Watch a rewarded ad or purchase to unlock custom backgrounds &amp; fonts
            </Text>
          </View>

          {lastAction ? (
            <View style={styles.actionLog}>
              <Text style={[styles.actionLogText, { color: colors.textSecondary }]}>
                {lastAction}
              </Text>
            </View>
          ) : null}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    paddingBottom: BottomTabInset + Spacing.four,
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
  },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.five,
    paddingTop: Spacing.six,
  },
  brandMark: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginBottom: Spacing.one,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  titleContainer: {
    alignItems: 'center',
    gap: Spacing.two,
  },
  title: {
    fontSize: 52,
    fontWeight: '700',
    letterSpacing: -1.5,
    textAlign: 'center',
  },
  accentBar: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 4,
  },
  accentSegment: {
    height: 5,
    width: 38,
    borderRadius: 3,
  },
  taglineContainer: {
    alignItems: 'center',
    marginTop: Spacing.two,
  },
  tagline: {
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0.3,
    opacity: 0.85,
    textAlign: 'center',
  },
  actions: {
    width: '100%',
    gap: Spacing.four,
    alignItems: 'center',
    paddingBottom: Spacing.four,
  },
  primaryButton: {
    width: '100%',
    maxWidth: 320,
  },
  secondaryButton: {
    width: '100%',
    maxWidth: 320,
  },
  hint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two,
    marginTop: Spacing.two,
    paddingHorizontal: Spacing.two,
    maxWidth: 300,
  },
  hintDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    flexShrink: 0,
  },
  hintText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    flex: 1,
  },
  actionLog: {
    marginTop: Spacing.three,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
  },
  actionLogText: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    opacity: 0.7,
  },
});
