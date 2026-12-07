import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import UserScreen from '../../components/UserScreen';
import SectionTitle from '../../components/SectionTitle';
import ServiceCard from '../../components/ServiceCard';
import EmptyState from '../../components/EmptyState';
import { colors, radius, spacing } from '../../theme';
import { useData } from '../../context/DataContext';

const accesos = [
  { icono: 'search-outline', texto: 'Explorar', ruta: '/explorar' },
  { icono: 'mail-outline', texto: 'Solicitudes', ruta: '/solicitudes' },
  { icono: 'timer-outline', texto: 'Créditos', ruta: '/creditos' },
];

export default function InicioScreen() {
  const {
    usuarioActual, usuarios, saldoUsuario, promedioUsuario, servicios, usuarioPorId,
    intercambiosDeUsuario, notificacionesDeUsuario, servicioPorId,
  } = useData();

  const usuario = usuarioActual || usuarios[0] || null;
  const saldo = usuario ? saldoUsuario(usuario.id) : 0;
  const promedio = usuario ? promedioUsuario(usuario.id) : 0;
  const activos = usuario ? intercambiosDeUsuario(usuario.id).filter((i) => i.estado !== 'Completado') : [];
  const noLeidas = usuario ? notificacionesDeUsuario(usuario.id).filter((n) => !n.leida).length : 0;
  const recomendados = servicios.filter((s) => s.estado === 'Activo').slice(0, 3);

  return (
    <UserScreen>
      <View style={styles.topRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.kicker}>Hola,</Text>
          <Text style={styles.name}>{usuario ? usuario.nombre : 'Invitado'}</Text>
        </View>
        <Pressable style={styles.bell} onPress={() => router.navigate('/solicitudes')}>
          <Ionicons name="notifications-outline" size={21} color={colors.primary} />
          {noLeidas > 0 ? <View style={styles.dot} /> : null}
        </Pressable>
      </View>

      <View style={styles.saldoCard}>
        <View style={styles.saldoTop}>
          <View>
            <Text style={styles.saldoLabel}>Saldo disponible</Text>
            <Text style={styles.saldoValue}>{saldo} créditos</Text>
          </View>
          <Text style={styles.repText}>
            {promedio ? `★ ${promedio.toFixed(1)}` : 'Sin reseñas'}
          </Text>
        </View>
        <View style={styles.linea} />
        <View style={styles.heroActions}>
          <Pressable style={styles.heroBtn} onPress={() => router.push('/credito-form')}>
            <Text style={styles.heroBtnText}>Transferir</Text>
          </Pressable>
          <Pressable style={styles.heroBtnOutline} onPress={() => router.navigate('/creditos')}>
            <Text style={styles.heroBtnOutlineText}>Historial</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.quickRow}>
        {accesos.map((a) => (
          <Pressable key={a.ruta} style={styles.quick} onPress={() => router.navigate(a.ruta)}>
            <Ionicons name={a.icono} size={20} color={colors.primary} />
            <Text style={styles.quickText}>{a.texto}</Text>
          </Pressable>
        ))}
      </View>

      <SectionTitle title="Intercambios activos" action="Ver todos" onAction={() => router.push('/intercambios')} />
      {activos.length === 0 ? (
        <EmptyState title="Sin intercambios activos" text="No tienes sesiones pendientes." />
      ) : (
        activos.map((i) => {
          const servicio = servicioPorId(i.servicioId);
          const otroId = i.usuarioA === usuario.id ? i.usuarioB : i.usuarioA;
          const otro = usuarioPorId(otroId);
          return (
            <Pressable
              key={i.id}
              style={styles.exchange}
              onPress={() => router.push({ pathname: '/intercambio-detalle', params: { id: i.id } })}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.exchangeTitle}>{servicio ? servicio.titulo : 'Intercambio'}</Text>
                <Text style={styles.exchangeSub}>Con {otro ? otro.nombre : 'un miembro'} · {i.horas} h</Text>
              </View>
              <Text style={styles.exchangeBadge}>{i.estado}</Text>
            </Pressable>
          );
        })
      )}

      <SectionTitle title="Servicios recomendados" action="Ver más" onAction={() => router.navigate('/explorar')} />
      {recomendados.map((s) => (
        <ServiceCard
          key={s.id}
          servicio={s}
          onPress={() => router.push({ pathname: '/servicio-detalle', params: { id: s.id } })}
        />
      ))}
    </UserScreen>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  kicker: { fontSize: 13, color: colors.textMuted },
  name: { fontSize: 22, fontWeight: 'bold', color: colors.text },
  bell: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: colors.card,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  dot: { position: 'absolute', top: 9, right: 9, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.danger },
  saldoCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md + 2,
    marginBottom: spacing.md,
  },
  saldoTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  saldoLabel: { fontSize: 12, color: colors.textMuted },
  saldoValue: { fontSize: 26, fontWeight: 'bold', color: colors.primary, marginTop: 2 },
  repText: { fontSize: 13, fontWeight: '600', color: colors.textMuted },
  linea: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm + 2 },
  heroActions: { flexDirection: 'row', gap: spacing.sm },
  heroBtn: {
    backgroundColor: colors.accent,
    borderRadius: radius.sm,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  heroBtnText: { fontSize: 13, fontWeight: '600', color: '#FFFFFF' },
  heroBtnOutline: {
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.sm,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  heroBtnOutlineText: { fontSize: 13, fontWeight: '600', color: colors.primary },
  quickRow: { flexDirection: 'row', gap: spacing.sm },
  quick: {
    flex: 1, alignItems: 'center', backgroundColor: colors.card, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border, paddingVertical: 12,
  },
  quickText: { fontSize: 12, fontWeight: '600', color: colors.primary, marginTop: 4 },
  exchange: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: spacing.md, marginBottom: spacing.sm,
  },
  exchangeTitle: { fontSize: 14, fontWeight: '600', color: colors.text },
  exchangeSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  exchangeBadge: { fontSize: 12, fontWeight: '700', color: colors.accent, marginLeft: spacing.sm },
});
