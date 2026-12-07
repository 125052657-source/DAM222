import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors, spacing } from '../theme';

export default function AdminHeader({ title, subtitle, back = false, onBack }) {
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };


  return (
    <View style={styles.box}>
      <View style={styles.row}>
        {back ? (
          <Pressable
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Volver"
            hitSlop={10}
            style={styles.back}
          >
            <Ionicons name="arrow-back" size={22} color={colors.accent} />
          </Pressable>
        ) : null}
        <Text style={styles.title}>{title}</Text>
      </View>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { marginBottom: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center' },
  back: { marginRight: spacing.sm, paddingVertical: 2 },
  title: { fontSize: 23, fontWeight: 'bold', color: colors.primary, flex: 1 },
  subtitle: { fontSize: 13, color: colors.textMuted, marginTop: 4 },
});
