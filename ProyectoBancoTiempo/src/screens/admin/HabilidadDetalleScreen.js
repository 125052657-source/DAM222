import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../components/Screen';
import AdminHeader from '../../components/AdminHeader';
import AdminButton from '../../components/AdminButton';
import Badge from '../../components/Badge';
import SectionTitle from '../../components/SectionTitle';
import DetailRow from '../../components/DetailRow';
import EmptyState from '../../components/EmptyState';
import ConfirmDialog from '../../components/ConfirmDialog';
import { colors, radius, spacing } from '../../theme';
import { useData } from '../../context/DataContext';

export default function HabilidadDetalleScreen() {
  const { id } = useLocalSearchParams();
  const {
    habilidadPorId, categoriaPorId, servicios, usuarioPorId, eliminarHabilidad,
  } = useData();
  const [confirmar, setConfirmar] = useState(false);

  const habilidad = habilidadPorId(id);
  if (!habilidad) {
    return (
      <Screen>
        <AdminHeader title="Habilidad" back />
        <EmptyState icon="alert-circle-outline" title="Habilidad no encontrada" text="Puede que se haya eliminado." />
      </Screen>
    );
  }

  const categoria = categoriaPorId(habilidad.categoriaId);
  const relacionados = servicios.filter((s) => s.habilidadId === habilidad.id);

  const borrar = () => {
    eliminarHabilidad(habilidad.id);
    setConfirmar(false);
    Alert.alert('Habilidad eliminada', 'Los servicios vinculados conservarán su registro, pero perderán la habilidad.');
    router.back();
  };

  return (
    <Screen>
      <AdminHeader title="Detalle de habilidad" back />

      <View style={styles.card}>
        <View style={styles.topRow}>
          <Text style={styles.nombre}>{habilidad.nombre}</Text>
          <Badge label={habilidad.nivel} tone="info" />
        </View>
        <Text style={styles.desc}>{habilidad.descripcion || 'Sin descripción registrada.'}</Text>
        <View style={styles.linea} />
        <DetailRow label="Categoría" value={categoria ? categoria.nombre : 'Sin categoría'} />
        <DetailRow label="Servicios vinculados" value={String(relacionados.length)} />
      </View>

      <SectionTitle
        title="Servicios con esta habilidad"
        action="Ver catálogo"
        onAction={() => router.push('/servicios')}
      />
      {relacionados.length === 0 ? (
        <EmptyState icon="albums-outline" title="Sin servicios" text="Aún no hay servicios publicados con esta habilidad." />
      ) : (
        relacionados.map((s) => {
          const autor = usuarioPorId(s.usuarioId);
          return (
            <Pressable key={s.id} style={styles.item} onPress={() => router.push({ pathname: '/servicio-detalle', params: { id: s.id } })}>
              <View style={styles.itemIcon}>
                <Ionicons name="pricetag-outline" size={17} color={colors.admin} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{s.titulo}</Text>
                <Text style={styles.itemSub}>{autor ? autor.nombre : 'Miembro'} · {s.horas} h · {s.estado}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
            </Pressable>
          );
        })
      )}

      <AdminButton label="Editar habilidad" icon="create-outline" onPress={() => router.push({ pathname: '/habilidad-form', params: { id: habilidad.id } })} />
      <AdminButton
        label="Crear servicio con esta habilidad"
        variant="outline"
        icon="add-circle-outline"
        onPress={() => router.push({ pathname: '/servicio-form', params: { habilidadId: habilidad.id } })}
      />
      <AdminButton label="Eliminar habilidad" variant="danger" icon="trash-outline" onPress={() => setConfirmar(true)} />

      <ConfirmDialog
        visible={confirmar}
        title="Eliminar habilidad"
        message={`¿Deseas eliminar «${habilidad.nombre}»? Esta acción afecta a ${relacionados.length} servicios vinculados.`}
        confirmLabel="Sí, eliminar"
        onConfirm={borrar}
        onCancel={() => setConfirmar(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
  nombre: { fontSize: 18, fontWeight: 'bold', color: colors.text, flex: 1, marginRight: spacing.sm },
  linea: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  card: {
    backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1,
    borderColor: colors.border, padding: spacing.md, marginBottom: spacing.sm,
  },
  desc: { fontSize: 13, color: colors.textMuted, lineHeight: 19 },
  item: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
    padding: spacing.sm + 4, marginBottom: spacing.sm,
  },
  itemIcon: {
    width: 34, height: 34, borderRadius: 8, backgroundColor: colors.adminSoft,
    alignItems: 'center', justifyContent: 'center', marginRight: spacing.sm + 4,
  },
  itemTitle: { fontSize: 14, fontWeight: '600', color: colors.text },
  itemSub: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
});
