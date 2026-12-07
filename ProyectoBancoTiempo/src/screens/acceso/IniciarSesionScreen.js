import React, { useState } from 'react';
import { View, Text, Switch, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../components/Screen';
import Header from '../../components/Header';
import Field from '../../components/Field';
import Button from '../../components/Button';
import { colors, radius, spacing } from '../../theme';
import { useData } from '../../context/DataContext';

export default function IniciarSesionScreen() {
  const { iniciarSesion } = useData();
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [aceptaLicencia, setAceptaLicencia] = useState(true);
  const [error, setError] = useState('');

  const entrar = () => {
    if (!aceptaLicencia) {
      setError('Debes aceptar la licencia de uso y términos para iniciar sesión.');
      return;
    }
    const resultado = iniciarSesion(correo, contrasena);
    if (!resultado.ok) {
      setError(resultado.error);
      return;
    }
    setError('');
    if (router.canDismiss()) router.dismissAll();
    router.replace(resultado.usuario.rol === 'Administrador' ? '/panel' : '/inicio');
  };

  return (
    <Screen>
      <Header title="Iniciar sesión" back />

      <View style={styles.card}>
        <Field
          label="Correo electrónico"
          value={correo}
          onChangeText={setCorreo}
          placeholder="haziel.cornejo@correo.mx"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Field
          label="Contraseña"
          value={contrasena}
          onChangeText={setContrasena}
          placeholder="Mínimo 8 caracteres"
          secure
        />

        <View style={styles.licenseBox}>
          <View style={styles.licenseRow}>
            <Text style={styles.licenseTitle}>Acepto licencia de uso y términos</Text>
            <Switch
              value={aceptaLicencia}
              onValueChange={setAceptaLicencia}
              trackColor={{ false: colors.border, true: colors.accent }}
              thumbColor="#FFFFFF"
            />
          </View>
          <Text style={styles.licenseText}>
            Licencia MIT · Al iniciar sesión aceptas el uso responsable de créditos de tiempo y las normas de la comunidad.
          </Text>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable onPress={() => router.push('/recuperar')} hitSlop={8}>
          <Text style={styles.link}>¿Olvidaste tu contraseña?</Text>
        </Pressable>

        <Button label="Entrar" onPress={entrar} />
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
  licenseBox: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm + 4,
    marginBottom: spacing.sm,
  },
  licenseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  licenseTitle: { fontSize: 13, fontWeight: '700', color: colors.primary, flex: 1, marginRight: 8 },
  licenseText: { fontSize: 11, color: colors.textMuted, lineHeight: 16 },
  error: { color: colors.danger, fontSize: 13, marginBottom: spacing.xs },
  link: { fontSize: 13, fontWeight: '600', color: colors.accent, marginTop: 2 },
});
