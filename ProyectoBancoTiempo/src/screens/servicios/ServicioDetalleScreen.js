import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Screen from '../../components/Screen';
import Header from '../../components/Header';
import Avatar from '../../components/Avatar';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import DetailRow from '../../components/DetailRow';
import RatingStars from '../../components/RatingStars';
import ConfirmDialog from '../../components/ConfirmDialog';
import EmptyState from '../../components/EmptyState';
import { colors, radius, spacing } from '../../theme';
import { useData } from '../../context/DataContext';

const tonoEstado = (estado) => {
  if (estado === 'Activo') return 'success';
  if (estado === 'Pausado') return 'warning';
  return 'info';
};

export default function ServicioDetalleScreen() {
  const { id } = useLocalSearchParams();
  const {
    servicioPorId, categoriaDeServicio, usuarioPorId, usuarioActual, esFavorito,
    toggleFavorito, promedioUsuario, calificacionesDeUsuario, eliminarServicio,
  } = useData();
  const [confirmar, setConfirmar] = useState(false);

  const servicio = servicioPorId(id);
  if (!servicio) {
    return (
      <Screen>
        <Header title="Servicio" back />
        <EmptyState icon="alert-circle-outline" title="Servicio no encontrado" text="Puede que se haya eliminado." />
      </Screen>
    );
  }

  const categoria = categoriaDeServicio(servicio);
  const autor = usuarioPorId(servicio.usuarioId);
  const esMio = usuarioActual && usuarioActual.id === servicio.usuarioId;
  const esAdmin = usuarioActual && usuarioActual.rol === 'Administrador';
  const favorito = esFavorito(servicio.id);
  const promedio = autor ? promedioUsuario(autor.id) : 0;
  const resenas = autor ? calificacionesDeUsuario(autor.id) : [];

  const borrar = () => {
    eliminarServicio(servicio.id);
    setConfirmar(false);
    Alert.alert('Servicio eliminado', 'La publicación se quitó del catálogo.');
    router.back();
  };

  const solicitar = () => {
    if (!usuarioActual) {
      Alert.alert('Inicia sesión', 'Necesitas una cuenta para solicitar un intercambio.');
      return;
    }
    if (esMio) {
      Alert.alert('Es tu servicio', 'No puedes solicitar tu propia publicación.');
      return;
    }
    router.push({ pathname: '/solicitud-form', params: { servicioId: servicio.id } });
  };

  return (
    <Screen>
      <Header title={servicio.titulo} back />

      <View style={styles.card}>
        <View style={styles.topRow}>
          <Badge label={servicio.estado} tone={tonoEstado(servicio.estado)} />
          <Pressable onPress={() => toggleFavorito(servicio.id)} hitSlop={8}>
            <Ionicons
              name={favorito ? 'heart' : 'heart-outline'}
              size={22}
              color={favorito ? colors.danger : colors.textMuted}
            />
          </Pressable>
        </View>
        <Text style={styles.desc}>{servicio.descripcion || 'Sin descripción.'}</Text>
        <View style={styles.linea} />
        <DetailRow label="Categoría" value={categoria ? categoria.nombre : 'Sin categoría'} />
        <DetailRow label="Duración" value={`${servicio.horas} horas`} />
        <DetailRow label="Modalidad" value={servicio.modalidad} />
        <DetailRow label="Publicado" value={servicio.fecha} />
      </View>

      {autor ? (
        <Pressable style={styles.author} onPress={() => router.push({ pathname: '/usuario-detalle', params: { id: autor.id } })}>
          <Avatar initials={autor.iniciales} size={42} />
          <View style={{ flex: 1, marginLeft: spacing.sm + 4 }}>
            <Text style={styles.authorName}>{autor.nombre}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
              <RatingStars value={promedio} size={13} />
              <Text style={styles.authorMeta}>
                {promedio ? `${promedio.toFixed(1)} (${resenas.length})` : 'Sin reseñas'}
              </Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
        </Pressable>
      ) : null}

      {esMio || esAdmin ? (
        <>
          <Button label="Editar servicio" onPress={() => router.push({ pathname: '/servicio-form', params: { id: servicio.id } })} />
          <Button label="Eliminar servicio" variant="danger" onPress={() => setConfirmar(true)} />
        </>
      ) : (
        <Button label="Solicitar intercambio" onPress={solicitar} />
      )}

      {!esMio ? (
        <Button
          label={favorito ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          variant="outline"
          icon={favorito ? 'heart-dislike-outline' : 'heart-outline'}
          onPress={() => toggleFavorito(servicio.id)}
        />
      ) : null}

      <ConfirmDialog
        visible={confirmar}
        title="Eliminar servicio"
        message={`¿Deseas eliminar «${servicio.titulo}»? Esta acción no se puede deshacer.`}
        confirmLabel="Sí, eliminar"
        onConfirm={borrar}
        onCancel={() => setConfirmar(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  linea: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  author: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
    padding: spacing.md, marginBottom: spacing.sm,
  },
  authorName: { fontSize: 15, fontWeight: '600', color: colors.text },
  authorMeta: { fontSize: 12, color: colors.textMuted, marginLeft: spacing.xs + 2 },
  card: {
    backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1,
    borderColor: colors.border, padding: spacing.md, marginBottom: spacing.sm + 4,
  },
  desc: { fontSize: 14, color: colors.text, lineHeight: 20 },
});
