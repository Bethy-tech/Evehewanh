import { Link, Stack } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Palette, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';

export default function NotFoundScreen() {
  const { t } = useAppState();
  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ title: t.brand.name }} />
      <View style={styles.container}>
        <Text style={styles.title}>{t.brand.name}</Text>
        <Link href="/(tabs)" style={styles.link}>
          <Text style={styles.linkText}>{t.tabs.home}</Text>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Palette.cream },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  title: { fontSize: 20, fontWeight: '700', color: Palette.plum },
  link: { marginTop: Spacing.lg, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.lg },
  linkText: { fontSize: 15, fontWeight: '600', color: Palette.coralDark },
});
