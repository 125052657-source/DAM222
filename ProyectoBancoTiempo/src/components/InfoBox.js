import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme';

const tones = {
  info: { bg: colors.primarySoft, fg: colors.primary },
  success: { bg: colors.successSoft, fg: colors.success },
  warning: { bg: colors.warningSoft, fg: colors.warning },
};

export default function InfoBox({ text, tone = 'info', title }) {
  const t = tones[tone] || tones.info;
  return (
    <View style={[styles.box, { backgroundColor: t.bg }]}>
      {title ? <Text style={[styles.title, { color: t.fg }]}>{title}</Text> : null}
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: spacing.md, borderRadius: radius.md, marginTop: spacing.md },
  title: { fontSize: 13, fontWeight: '700', marginBottom: 2 },
  text: { fontSize: 13, color: colors.text, lineHeight: 18 },
});
