import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../components/Screen';
import AdminHeader from '../../components/AdminHeader';
import AdminButton from '../../components/AdminButton';
import Avatar from '../../components/Avatar';
import Badge from '../../components/Badge';
import SectionTitle from '../../components/SectionTitle';
import DetailRow from '../../components/DetailRow';
import InfoBox from '../../components/InfoBox';
import ConfirmDialog from '../../components/ConfirmDialog';
import EmptyState from '../../components/EmptyState';
import { colors, radius, spacing } from '../../theme';
import { useData } from '../../context/DataContext';

const tono = (estado) => {
  if (estado === 'Resuelto') return 'success';
  if (estado === 'Pendiente') return 'warning';
  return 'info';
};

export default function ReporteDetalleScreen() {
  const { id } = useLocalSearchParams();
  const {
    reportePorId, usuarioPorId, servicioPorId, actualizarReporte, eliminarReporte,
  } = useData();
  const [confirmar, setConfirmar] = useState(false);

  const reporte = reportePorId(id);
  if (!reporte) {
    return (
      <Screen>
        <AdminHeader title="Reporte" back />
        <EmptyState icon="alert-circle-outline" title="Reporte no encontrado" text="Puede que se haya eliminado." />
      </Screen>
    );
  }

  const reporta = usuarioPorId(reporte.reportaId);
  const reportado = usuarioPorId(reporte.reportadoId);
  const servicio = reporte.servicioId ? servicioPorId(reporte.servicioId) : null;

  const cambiar = (estado) => {
    actualizarReporte(reporte.id, { estado });
    Alert.alert('Reporte actualizado', `El reporte quedó como «${estado}».`);
  };

  const borrar = () => {
    eliminarReporte(reporte.id);
    setConfirmar(false);
    Alert.alert('Reporte eliminado', 'El registro se quitó de la bandeja.');
    router.back();
  };

  return (
    <Screen>
      <AdminHeader title="Detalle del reporte" back />

      <View style={styles.card}>
        <View style={styles.topRow}>
          <Text style={styles.tipo}>{reporte.tipo}</Text>
          <Badge label={reporte.estado} tone={tono(reporte.estado)} />
        </View>
        <Text style={styles.fecha}>Reportado el {reporte.fecha}</Text>
        <View style={styles.separador} />
        <Text style={styles.motivo}>{reporte.motivo}</Text>
      </View>

      <SectionTitle title="Personas involucradas" />
      <View style={styles.card}>
        <View style={styles.persona}>
          <Avatar initials={reporta ? reporta.iniciales : '??'} size={40} />
          <View style={{ flex: 1, marginLeft: spacing.sm + 4 }}>
            <Text style={styles.personaRol}>Quien reporta</Text>
            <Text style={styles.personaNombre}>{reporta ? reporta.nombre : '—'}</Text>
          </View>
          {reporta ? (
            <Pressable style={styles.verBtn} onPress={() => router.push({ pathname: '/usuario-detalle', params: { id: reporta.id } })}>
              <Text style={styles.verText}>Ver</Text>
            </Pressable>
          ) : null}
        </View>
        <View style={styles.separador} />
        <View style={styles.persona}>
          <Avatar initials={reportado ? reportado.iniciales : '??'} size={40} />
          <View style={{ flex: 1, marginLeft: spacing.sm + 4 }}>
            <Text style={styles.personaRol}>Persona reportada</Text>
            <Text style={styles.personaNombre}>{reportado ? reportado.nombre : '—'}</Text>
          </View>
          {reportado ? (
            <Pressable style={styles.verBtn} onPress={() => router.push({ pathname: '/usuario-detalle', params: { id: reportado.id } })}>
              <Text style={styles.verText}>Ver</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <SectionTitle title="Contexto" />
      <View style={styles.cardInfo}>
        <DetailRow label="Tipo de reporte" value={reporte.tipo} icon="flag-outline" tone="admin" />
        <DetailRow label="Servicio relacionado" value={servicio ? servicio.titulo : 'No aplica'} icon="pricetag-outline" tone="admin" />
        <DetailRow label="Estado actual" value={reporte.estado} icon="shield-outline" tone="admin" />
      </View>

      {servicio ? (
        <AdminButton
          label="Ver servicio reportado"
          variant="outline"
          icon="pricetag-outline"
          onPress={() => router.push({ pathname: '/servicio-detalle', params: { id: servicio.id } })}
        />
      ) : null}

      <AdminButton label="Marcar en revisión" variant="outline" onPress={() => cambiar('En revisión')} />
      <AdminButton label="Marcar como resuelto" onPress={() => cambiar('Resuelto')} />
      <AdminButton label="Eliminar reporte" variant="danger" onPress={() => setConfirmar(true)} />

      <ConfirmDialog
        visible={confirmar}
        title="Eliminar reporte"
        message="El reporte se quitará de la bandeja. Esta acción no se puede deshacer."
        confirmLabel="Sí, eliminar"
        onConfirm={borrar}
        onCancel={() => setConfirmar(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 },
  tipo: { fontSize: 18, fontWeight: 'bold', color: colors.text, flex: 1, marginRight: spacing.sm },
  fecha: { fontSize: 12, color: colors.textMuted },
  motivo: { fontSize: 14, color: colors.text, lineHeight: 20 },
  card: {
    backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1,
    borderColor: colors.border, padding: spacing.md, marginBottom: spacing.sm,
  },
  persona: { flexDirection: 'row', alignItems: 'center' },
  personaRol: { fontSize: 11, color: colors.textMuted },
  personaNombre: { fontSize: 14, fontWeight: '600', color: colors.text },
  separador: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm + 2 },
  verBtn: {
    borderWidth: 1, borderColor: colors.admin, borderRadius: radius.sm,
    paddingHorizontal: spacing.md, paddingVertical: 5,
  },
  verText: { fontSize: 12, fontWeight: '600', color: colors.admin },
  cardInfo: {
    backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1,
    borderColor: colors.border, paddingHorizontal: spacing.md, paddingVertical: spacing.xs,
  },
});
