import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import UserScreen from '../../components/UserScreen';
import Header from '../../components/Header';
import Avatar from '../../components/Avatar';
import EmptyState from '../../components/EmptyState';
import MenuRow from '../../components/MenuRow';
import { colors, radius, spacing } from '../../theme';
import { useData } from '../../context/DataContext';

export default function MiPerfilScreen() {
  const {
    usuarioActual, usuarioPorId, saldoUsuario, promedioUsuario,
    calificacionesDeUsuario, serviciosDeUsuario, favoritosDeUsuario, cerrarSesion,
  } = useData();
  const usuario = usuarioActual || usuarioPorId('u1');

  if (!usuario) {
    return (
      <UserScreen>
        <Header title="Mi perfil" />
        <EmptyState title="Sesión cerrada" text="Inicia sesión para ver tu perfil." />
      </UserScreen>
    );
  }

  const calificaciones = calificacionesDeUsuario(usuario.id);
  const servicios = serviciosDeUsuario(usuario.id);
  const favoritos = favoritosDeUsuario(usuario.id);
  const promedio = promedioUsuario(usuario.id);

  const salir = () => {
    cerrarSesion();
    if (router.canDismiss()) router.dismissAll();
    router.replace('/');
  };

  return (
    <UserScreen>
      <Header title="Mi perfil" />

      <View style={styles.hero}>
        <Avatar initials={usuario.iniciales} size={56} />
        <Text style={styles.name}>{usuario.nombre}</Text>
        <Text style={styles.meta}>
          {usuario.rol} · {usuario.ubicacion || 'Sin ubicación'}
        </Text>
        <Text style={styles.meta}>
          {promedio ? `★ ${promedio.toFixed(1)} (${calificaciones.length} reseñas)` : 'Sin reseñas'}
        </Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{saldoUsuario(usuario.id)}</Text>
          <Text style={styles.statLabel}>Créditos</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{servicios.length}</Text>
          <Text style={styles.statLabel}>Servicios</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{favoritos.length}</Text>
          <Text style={styles.statLabel}>Favoritos</Text>
        </View>
      </View>

      <View style={styles.bioCard}>
        <Text style={styles.bioText}>{usuario.bio || 'Sin descripción.'}</Text>
        <Text style={styles.contactText}>{usuario.correo}</Text>
        <Text style={styles.contactText}>{usuario.telefono || 'Sin teléfono'}</Text>
      </View>

      <MenuRow
        icon="create-outline"
        title="Editar perfil"
        onPress={() => router.push('/editar-perfil')}
      />
      <MenuRow
        icon="albums-outline"
        title="Mis servicios"
        subtitle={`${servicios.length} publicados`}
        onPress={() => router.push('/servicios')}
      />
      <MenuRow
        icon="heart-outline"
        title="Favoritos"
        subtitle={`${favoritos.length} guardados`}
        onPress={() => router.push('/favoritos')}
      />
      <MenuRow
        icon="star-outline"
        title="Calificaciones"
        subtitle={`${calificaciones.length} recibidas`}
        onPress={() => router.push('/calificaciones')}
      />

      <Pressable style={styles.logout} onPress={salir}>
        <Ionicons name="log-out-outline" size={18} color={colors.danger} />
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </Pressable>
    </UserScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  name: { fontSize: 19, fontWeight: 'bold', color: colors.text, marginTop: spacing.sm },
  meta: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: 'bold', color: colors.primary },
  statLabel: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  statDivider: { width: 1, height: 24, backgroundColor: colors.border },
  bioCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginVertical: spacing.sm,
  },
  bioText: { fontSize: 13, color: colors.text, lineHeight: 19, marginBottom: spacing.xs },
  contactText: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
    paddingVertical: spacing.md,
  },
  logoutText: { fontSize: 14, fontWeight: '600', color: colors.danger, marginLeft: 6 },
});
