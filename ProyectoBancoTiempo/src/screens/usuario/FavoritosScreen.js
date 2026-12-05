import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../components/Screen';
import Header from '../../components/Header';
import ServiceCard from '../../components/ServiceCard';
import EmptyState from '../../components/EmptyState';
import { colors, spacing } from '../../theme';
import { useData } from '../../context/DataContext';

export default function FavoritosScreen() {
  const { usuarioActual, favoritosDeUsuario } = useData();
  const favoritos = usuarioActual ? favoritosDeUsuario(usuarioActual.id) : [];

  return (
    <Screen>
      <Header title="Favoritos" back />

      {favoritos.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="Todavía no tienes favoritos"
          text="Toca el corazón de cualquier servicio para guardarlo aquí y encontrarlo después."
        />
      ) : (
        <>
          <Text style={styles.count}>
            {favoritos.length} {favoritos.length === 1 ? 'servicio guardado' : 'servicios guardados'}
          </Text>
          {favoritos.map((f) => (
            <ServiceCard
              key={f.id}
              servicio={f.servicio}
              onPress={() => router.push({ pathname: '/servicio-detalle', params: { id: f.servicio.id } })}
            />
          ))}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  count: { fontSize: 12, color: colors.textMuted, marginBottom: spacing.sm },
});
