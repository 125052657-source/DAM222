import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';

export default function Field({
  label,
  value,
  onChangeText,
  icon,
  secure = false,
  hint,
  keyboardType,
  multiline = false,
  placeholder,
  autoCapitalize = 'sentences',
}) {
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.inputRow}>
        <TextInput
          style={[styles.input, multiline && styles.multiline]}
          value={onChangeText ? value : undefined}
          defaultValue={onChangeText ? undefined : value}
          onChangeText={onChangeText}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          multiline={multiline}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          autoCapitalize={autoCapitalize}
        />
        {icon ? <Ionicons name={icon} size={18} color={colors.textMuted} /> : null}
      </View>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.sm + 2 },
  label: { fontSize: 13, fontWeight: '600', color: colors.text, marginBottom: 6 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
  },
  input: { flex: 1, fontSize: 15, color: colors.text, paddingVertical: 11 },
  multiline: { minHeight: 72, textAlignVertical: 'top' },
  hint: { fontSize: 11, color: colors.textMuted, marginTop: 4 },
});
