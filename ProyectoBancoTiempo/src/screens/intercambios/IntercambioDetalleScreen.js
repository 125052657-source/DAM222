import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../components/Screen';
import Header from '../../components/Header';
import Avatar from '../../components/Avatar';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import DetailRow from '../../components/DetailRow';
import InfoBox from '../../components/InfoBox';
import ConfirmDialog from '../../components/ConfirmDialog';
import EmptyState from '../../components/EmptyState';
import { colors, radius, spacing } from '../../theme';
import { useData } from '../../context/DataContext';

export default function IntercambioDetalleScreen() {
  const { id } = useLocalSearchParams();
  const {
    intercambioPorId, servicioPorId, usuarioPorId, usuarioActual,
    confirmarIntercambio, completarIntercambio, eliminar,
  } = useData();
  const [confirmar, setConfirmar] = useState(false);

  const intercambio = intercambioPorId(id);
  if (!intercambio) {
    return (
      <Screen>
        <Header title="Intercambio" back />
        <EmptyState icon="alert-circle-outline" title="Intercambio no encontrado" text="Puede que se haya eliminado." />
      </Screen>
    );
  }

  const servicio = servicioPorId(intercambio.servicioId);
  const a = usuarioPorId(intercambio.usuarioA);
  const b = usuarioPorId(intercambio.usuarioB);
  const soyA = usuarioActual && usuarioActual.id === intercambio.usuarioA;
  const soyB = usuarioActual && usuarioActual.id === intercambio.usuarioB;
  const miConfirmacion = soyA ? intercambio.confirmadoA : soyB ? intercambio.confirmadoB : false;
  const ambas = intercambio.confirmadoA && intercambio.confirmadoB;
  const completado = intercambio.estado === 'Completado';
  const esAdmin = usuarioActual && usuarioActual.rol === 'Administrador';

  const confirmarYo = () => {
    confirmarIntercambio(intercambio.id);
    Alert.alert('Confirmación registrada', 'Cuando la otra persona confirme, podrán completar el intercambio.');
  };

  const completar = () => {
    completarIntercambio(intercambio.id);
    setConfirmar(false);
    Alert.alert(
      'Intercambio completado',
      `Se transfirieron ${intercambio.horas} créditos de ${a ? a.nombre : 'A'} a ${b ? b.nombre : 'B'}.`
    );
  };

  return (
    <Screen>
      <Header title="Detalle del intercambio" back />

      <View style={styles.card}>
        <View style={styles.topRow}>
          <Text style={styles.title}>{servicio ? servicio.titulo : 'Intercambio de tiempo'}</Text>
          <Badge label={intercambio.estado} tone={completado ? 'success' : 'info'} />
        </View>
        <Text style={styles.sub}>{intercambio.horas} horas · {intercambio.fecha}</Text>
        <View style={styles.linea} />
        <DetailRow label="Solicitante" value={`${a ? a.nombre : '—'} (${intercambio.confirmadoA ? 'Confirmó' : 'Pendiente'})`} />
        <DetailRow label="Proveedor" value={`${b ? b.nombre : '—'} (${intercambio.confirmadoB ? 'Confirmó' : 'Pendiente'})`} />
      </View>

      {!completado && (soyA || soyB) && !miConfirmacion ? (
        <Button label="Confirmar que se realizó" icon="checkmark-done-outline" onPress={confirmarYo} />
      ) : null}

      {!completado && (ambas || esAdmin) ? (
        <Button label="Completar intercambio" icon="checkmark-circle-outline" onPress={() => setConfirmar(true)} />
      ) : null}

      {completado ? (
        <Button
          label="Calificar a mi contraparte"
          icon="star-outline"
          onPress={() => router.push({ pathname: '/calificacion-form', params: { intercambioId: intercambio.id } })}
        />
      ) : null}

      {servicio ? (
        <Button
          label="Ver servicio"
          variant="outline"
          icon="pricetag-outline"
          onPress={() => router.push({ pathname: '/servicio-detalle', params: { id: servicio.id } })}
        />
      ) : null}

      {esAdmin ? (
        <Button
          label="Eliminar intercambio (admin)"
          variant="danger"
          icon="trash-outline"
          onPress={() => {
            eliminar('intercambios', intercambio.id);
            Alert.alert('Intercambio eliminado', 'Se quitó el registro del historial.');
            router.back();
          }}
        />
      ) : null}

      <ConfirmDialog
        visible={confirmar}
        title="Completar intercambio"
        message={`Se transferirán ${intercambio.horas} créditos de ${a ? a.nombre : 'una persona'} a ${b ? b.nombre : 'la otra'}. Esta acción actualiza los saldos.`}
        confirmLabel="Sí, completar"
        onConfirm={completar}
        onCancel={() => setConfirmar(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1,
    borderColor: colors.border, padding: spacing.md, marginBottom: spacing.sm + 4,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
  title: { fontSize: 17, fontWeight: 'bold', color: colors.text, flex: 1, marginRight: spacing.sm },
  sub: { fontSize: 12, color: colors.textMuted },
  linea: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
});
