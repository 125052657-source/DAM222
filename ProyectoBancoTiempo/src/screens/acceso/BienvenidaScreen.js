import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Screen from '../../components/Screen';
import Button from '../../components/Button';
import { colors, radius, spacing, shadow } from '../../theme';

export default function BienvenidaScreen() {
  return (
    <Screen>
      <View style={styles.wrap}>
        <View style={styles.card}>
          <View style={styles.logoBox}>
            <Ionicons name="time-outline" size={38} color={colors.accent} />
          </View>
          <Text style={styles.title}>Banco de Tiempo</Text>
          <Text style={styles.subtitle}>
            Comparte habilidades y recibe ayuda usando créditos de tiempo (1 hora = 1 crédito).
          </Text>

          <View style={styles.actions}>
            <Button label="Iniciar sesión" onPress={() => router.push('/iniciar-sesion')} />
            <Button
              label="Crear cuenta"
              variant="outline"
              onPress={() => router.push('/registro')}
            />
          </View>

          <Text style={styles.license}>Licencia MIT · Uso comunitario</Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingTop: spacing.xl * 2 },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadow,
  },
  logoBox: {
    width: 68,
    height: 68,
    borderRadius: 18,
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: { fontSize: 26, fontWeight: 'bold', color: colors.primary, textAlign: 'center' },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  actions: { width: '100%' },
  license: { fontSize: 11, color: colors.textMuted, marginTop: spacing.md },
});
