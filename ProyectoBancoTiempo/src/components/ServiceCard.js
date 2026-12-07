import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import { useData } from '../context/DataContext';

// Tarjeta simple de servicio
export default function ServiceCard({ servicio, onPress, onFavorito, mostrarAutor = true }) {
  const { categoriaDeServicio, usuarioPorId, esFavorito, toggleFavorito } = useData();
  const categoria = categoriaDeServicio(servicio);
  const autor = usuarioPorId(servicio.usuarioId);
  const favorito = esFavorito(servicio.id);

  const alternar = () => {
    if (onFavorito) onFavorito(servicio);
    else toggleFavorito(servicio.id);
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      <View style={styles.top}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title} numberOfLines={1}>{servicio.titulo}</Text>
          {mostrarAutor && autor ? (
            <Text style={styles.author} numberOfLines={1}>{autor.nombre}</Text>
          ) : null}
        </View>
        <Pressable onPress={alternar} hitSlop={8} accessibilityRole="button" accessibilityLabel="Favorito">
          <Ionicons
            name={favorito ? 'heart' : 'heart-outline'}
            size={20}
            color={favorito ? colors.danger : colors.textMuted}
          />
        </Pressable>
      </View>

      {servicio.descripcion ? (
        <Text style={styles.desc} numberOfLines={2}>{servicio.descripcion}</Text>
      ) : null}

      <View style={styles.linea} />

      <Text style={styles.meta}>
        {servicio.horas} h · {servicio.modalidad}
        {categoria ? ` · ${categoria.nombre}` : ''}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm + 4,
  },
  top: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: 'bold', color: colors.primary },
  author: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  desc: { fontSize: 13, color: colors.textMuted, lineHeight: 18, marginTop: spacing.xs + 2 },
  linea: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  meta: { fontSize: 12, fontWeight: '600', color: colors.accent },
});
