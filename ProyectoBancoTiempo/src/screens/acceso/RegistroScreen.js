import React, { useState } from 'react';
import { View, Text, Switch, Pressable, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../components/Screen';
import Header from '../../components/Header';
import Field from '../../components/Field';
import Button from '../../components/Button';
import { colors, radius, spacing } from '../../theme';
import { useData } from '../../context/DataContext';

export default function RegistroScreen() {
  const { registrarse } = useData();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [acepta, setAcepta] = useState(true);

  const crearCuenta = () => {
    if (nombre.trim().length < 3) {
      Alert.alert('Falta tu nombre', 'Escribe tu nombre completo.');
      return;
    }
    if (!correo.includes('@')) {
      Alert.alert('Correo inválido', 'Escribe un correo electrónico válido.');
      return;
    }
    if (contrasena.length < 8) {
      Alert.alert('Contraseña corta', 'Usa al menos 8 caracteres.');
      return;
    }
    if (!acepta) {
      Alert.alert('Términos', 'Debes aceptar los términos para crear tu cuenta.');
      return;
    }

    const resultado = registrarse({
      nombre: nombre.trim(),
      correo: correo.trim(),
      telefono: telefono.trim(),
      contrasena,
      ubicacion: ubicacion.trim() || 'Querétaro',
    });

    if (!resultado.ok) {
      Alert.alert('No se pudo crear la cuenta', resultado.error);
      return;
    }

    Alert.alert('Cuenta creada', 'Recibiste 5 créditos de bienvenida.');
    if (router.canDismiss()) router.dismissAll();
    router.replace('/inicio');
  };

  return (
    <Screen>
      <Header title="Crear cuenta" back />

      <View style={styles.card}>
        <Field label="Nombre completo *" value={nombre} onChangeText={setNombre} placeholder="Haziel Cornejo" />
        <Field
          label="Correo electrónico *"
          value={correo}
          onChangeText={setCorreo}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="haziel.cornejo@correo.mx"
        />
        <Field label="Teléfono" value={telefono} onChangeText={setTelefono} keyboardType="phone-pad" />
        <Field
          label="Contraseña *"
          value={contrasena}
          onChangeText={setContrasena}
          secure
          hint="Mínimo 8 caracteres."
        />
        <Field label="Ubicación" value={ubicacion} onChangeText={setUbicacion} placeholder="Centro, Querétaro" />

        <View style={styles.switchRow}>
          <Text style={styles.switchTitle}>Acepto licencia de uso (MIT) y términos</Text>
          <Switch value={acepta} onValueChange={setAcepta} trackColor={{ false: colors.border, true: colors.accent }} />
        </View>

        <Button label="Registrarme" onPress={crearCuenta} />
      </View>

      <Pressable onPress={() => router.push('/iniciar-sesion')} hitSlop={8}>
        <Text style={styles.footer}>Ya tengo cuenta · Iniciar sesión</Text>
      </Pressable>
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
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },
  switchTitle: { fontSize: 13, fontWeight: '600', color: colors.text },
  footer: { textAlign: 'center', fontSize: 13, fontWeight: '600', color: colors.primary, marginTop: spacing.md },
});
