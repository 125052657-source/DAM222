import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import Screen from '../../components/Screen';
import Header from '../../components/Header';
import Field from '../../components/Field';
import Button from '../../components/Button';
import { colors, radius, spacing } from '../../theme';

export default function RecuperarContrasenaScreen() {
  const [correo, setCorreo] = useState('haziel.cornejo@correo.mx');

  const enviar = () => {
    if (!correo.includes('@')) {
      Alert.alert('Correo inválido', 'Escribe el correo de tu cuenta.');
      return;
    }
    Alert.alert(
      'Enlace enviado',
      `Se enviaron las instrucciones de recuperación a ${correo}.`
    );
  };

  return (
    <Screen>
      <Header title="Recuperar contraseña" back />

      <View style={styles.card}>
        <Text style={styles.paragraph}>
          Ingresa tu correo para enviarte un enlace de recuperación.
        </Text>

        <Field
          label="Correo de la cuenta"
          value={correo}
          onChangeText={setCorreo}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Button label="Enviar enlace" onPress={enviar} />
        <Button
          label="Volver a iniciar sesión"
          variant="outline"
          onPress={() => router.replace('/iniciar-sesion')}
        />
      </View>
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
  paragraph: { fontSize: 13, color: colors.textMuted, marginBottom: spacing.md, lineHeight: 19 },
});
