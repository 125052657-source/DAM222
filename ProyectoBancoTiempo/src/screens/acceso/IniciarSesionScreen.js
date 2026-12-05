import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../components/Screen';
import Header from '../../components/Header';
import Field from '../../components/Field';
import Button from '../../components/Button';
import { colors, radius, spacing } from '../../theme';
import { useData } from '../../context/DataContext';

export default function IniciarSesionScreen() {
  const { iniciarSesion, iniciarSesionComo } = useData();
  const [correo, setCorreo] = useState('ana.martinez@correo.mx');
  const [contrasena, setContrasena] = useState('12345678');
  const [error, setError] = useState('');

  const irAlInicio = (rol) => {
    if (router.canDismiss()) router.dismissAll();
    router.replace(rol === 'Administrador' ? '/panel' : '/inicio');
  };

  const entrar = () => {
    const resultado = iniciarSesion(correo, contrasena);
    if (!resultado.ok) {
      setError(resultado.error);
      return;
    }
    setError('');
    irAlInicio(resultado.usuario.rol);
  };

  const accesoRapido = (id) => {
    const usuario = iniciarSesionComo(id);
    if (usuario) irAlInicio(usuario.rol);
  };

  return (
    <Screen>
      <Header title="Iniciar sesión" back />

      <View style={styles.card}>
        <Field
          label="Correo electrónico"
          value={correo}
          onChangeText={setCorreo}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Field
          label="Contraseña"
          value={contrasena}
          onChangeText={setContrasena}
          secure
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable onPress={() => router.push('/recuperar')} hitSlop={8}>
          <Text style={styles.link}>¿Olvidaste tu contraseña?</Text>
        </Pressable>

        <Button label="Entrar" onPress={entrar} />
      </View>

      <Text style={styles.rapidoTitulo}>Acceso rápido (demo)</Text>
      <View style={styles.rapidoRow}>
        <Pressable style={styles.rapidoBtn} onPress={() => accesoRapido('u1')}>
          <Text style={styles.rapidoText}>Ana (Usuario)</Text>
        </Pressable>
        <Pressable style={styles.rapidoBtn} onPress={() => accesoRapido('u4')}>
          <Text style={styles.rapidoText}>Lucía (Admin)</Text>
        </Pressable>
      </View>

      <Button label="Crear cuenta" variant="outline" onPress={() => router.push('/registro')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  error: { color: colors.danger, fontSize: 13, marginBottom: spacing.xs },
  link: { fontSize: 13, fontWeight: '600', color: colors.primary, marginTop: 2 },
  rapidoTitulo: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textMuted,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  rapidoRow: { flexDirection: 'row', gap: spacing.sm },
  rapidoBtn: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: 11,
    alignItems: 'center',
  },
  rapidoText: { fontSize: 13, fontWeight: '600', color: colors.text },
});
