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

export default function CategoriaDetalleScreen() {
  const { id } = useLocalSearchParams();
  const {
    categoriaPorId, habilidadesDeCategoria, serviciosDeCategoria,
    actualizarCategoria, eliminarCategoria,
  } = useData();
  const [confirmar, setConfirmar] = useState(false);

  const categoria = categoriaPorId(id);
  if (!categoria) {
    return (
      <Screen>
        <AdminHeader title="Categoría" back />
        <EmptyState icon="alert-circle-outline" title="Categoría no encontrada" text="Puede que se haya eliminado." />
      </Screen>
    );
  }

  const habilidades = habilidadesDeCategoria(categoria.id);
  const servicios = serviciosDeCategoria(categoria.id);

  const borrar = () => {
    eliminarCategoria(categoria.id);
    setConfirmar(false);
    Alert.alert('Categoría eliminada', 'Las habilidades vinculadas quedaron sin categoría.');
    router.back();
  };

  return (
    <Screen>
      <AdminHeader title="Detalle de categoría" back />

      <View style={styles.card}>
        <View style={styles.topRow}>
          <Text style={styles.nombre}>{categoria.nombre}</Text>
          <Badge label={categoria.activa ? 'Activa' : 'Inactiva'} tone={categoria.activa ? 'success' : 'warning'} />
        </View>
        <Text style={styles.desc}>{categoria.descripcion || 'Sin descripción.'}</Text>
        <View style={styles.linea} />
        <DetailRow label="Habilidades" value={String(habilidades.length)} />
        <DetailRow label="Servicios activos" value={String(servicios.length)} />
      </View>

      <SectionTitle
        title="Habilidades de la categoría"
        action="Agregar"
        onAction={() => router.push({ pathname: '/habilidad-form', params: { categoriaId: categoria.id } })}
      />
      {habilidades.length === 0 ? (
        <EmptyState icon="pricetags-outline" title="Sin habilidades" text="Agrega la primera habilidad de esta categoría." />
      ) : (
        habilidades.map((h) => {
          const enServicios = servicios.filter((s) => s.habilidadId === h.id).length;
          return (
            <Pressable key={h.id} style={styles.item} onPress={() => router.push({ pathname: '/habilidad-detalle', params: { id: h.id } })}>
              <View style={styles.itemIcon}>
                <Ionicons name="pricetag-outline" size={17} color={colors.admin} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{h.nombre}</Text>
                <Text style={styles.itemSub}>{h.nivel} · {enServicios} servicios</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
            </Pressable>
          );
        })
      )}

      <SectionTitle title="Información" />
      <View style={styles.card}>
        <DetailRow label="Nombre" value={categoria.nombre} icon="albums-outline" tone="admin" />
        <DetailRow label="Ícono" value={categoria.icono} icon="image-outline" tone="admin" />
        <DetailRow label="Estado" value={categoria.activa ? 'Activa' : 'Inactiva'} icon="toggle-outline" tone="admin" />
      </View>

      <AdminButton label="Editar categoría" icon="create-outline" onPress={() => router.push({ pathname: '/categoria-form', params: { id: categoria.id } })} />
      <AdminButton
        label={categoria.activa ? 'Desactivar categoría' : 'Activar categoría'}
        variant="outline"
        icon={categoria.activa ? 'pause-circle-outline' : 'play-circle-outline'}
        onPress={() => {
          actualizarCategoria(categoria.id, { activa: !categoria.activa });
          Alert.alert('Estado actualizado', 'El cambio se aplicó al catálogo.');
        }}
      />
      <AdminButton label="Eliminar categoría" variant="danger" icon="trash-outline" onPress={() => setConfirmar(true)} />

      <ConfirmDialog
        visible={confirmar}
        title="Eliminar categoría"
        message={`¿Deseas eliminar «${categoria.nombre}»? Las ${habilidades.length} habilidades vinculadas quedarán sin categoría.`}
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
  desc: { fontSize: 13, color: colors.textMuted, lineHeight: 19 },
  linea: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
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
  card: {
    backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1,
    borderColor: colors.border, padding: spacing.md, marginBottom: spacing.sm,
  },
});
