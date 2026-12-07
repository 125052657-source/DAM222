import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import UserScreen from '../../components/UserScreen';
import Header from '../../components/Header';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
import { colors, radius, spacing } from '../../theme';
import { useData } from '../../context/DataContext';

export default function CreditosScreen() {
  const { usuarioActual, saldoUsuario, movimientosDeUsuario } = useData();
  const movimientos = usuarioActual ? movimientosDeUsuario(usuarioActual.id) : [];
  const saldo = usuarioActual ? saldoUsuario(usuarioActual.id) : 0;
  const ganados = movimientos.filter((m) => m.monto > 0).reduce((t, m) => t + Number(m.monto), 0);
  const gastados = movimientos.filter((m) => m.monto < 0).reduce((t, m) => t + Math.abs(Number(m.monto)), 0);

  return (
    <UserScreen>
      <Header title="Mis créditos" />

      <View style={styles.card}>
        <Text style={styles.label}>Saldo disponible</Text>
        <Text style={styles.value}>{saldo} créditos</Text>
        <View style={styles.linea} />
        <View style={styles.row}>
          <Text style={styles.statOk}>+{ganados} ganados</Text>
          <Text style={styles.statNo}>-{gastados} usados</Text>
        </View>
      </View>

      <Button label="Transferir créditos" onPress={() => router.push('/credito-form')} />

      <Text style={styles.section}>Movimientos</Text>
      {movimientos.length === 0 ? (
        <EmptyState title="Sin movimientos" text="No hay movimientos registrados." />
      ) : (
        movimientos.map((m) => {
          const positivo = Number(m.monto) > 0;
          return (
            <View key={m.id} style={styles.mov}>
              <View style={{ flex: 1 }}>
                <Text style={styles.movConcepto}>{m.concepto}</Text>
                <Text style={styles.movFecha}>{m.fecha}</Text>
              </View>
              <Text style={[styles.movMonto, { color: positivo ? colors.primary : colors.accent }]}>
                {positivo ? '+' : ''}{m.monto} h
              </Text>
            </View>
          );
        })
      )}

      <Pressable style={styles.historyLink} onPress={() => router.push('/intercambios')}>
        <Text style={styles.historyText}>Ver mis intercambios</Text>
        <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
      </Pressable>
    </UserScreen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md + 2,
  },
  label: { fontSize: 12, color: colors.textMuted },
  value: { fontSize: 28, fontWeight: 'bold', color: colors.primary, marginTop: 2 },
  linea: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm + 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  statOk: { fontSize: 13, fontWeight: '600', color: colors.primary },
  statNo: { fontSize: 13, fontWeight: '600', color: colors.accent },
  section: { fontSize: 15, fontWeight: 'bold', color: colors.text, marginTop: spacing.lg, marginBottom: spacing.sm },
  mov: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
    padding: spacing.md, marginBottom: spacing.sm,
  },
  movConcepto: { fontSize: 13, fontWeight: '600', color: colors.text },
  movFecha: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  movMonto: { fontSize: 14, fontWeight: 'bold', marginLeft: spacing.sm },
  historyLink: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1,
    borderColor: colors.border, padding: spacing.md, marginTop: spacing.xs,
  },
  historyText: { fontSize: 14, fontWeight: '600', color: colors.primary },
});
