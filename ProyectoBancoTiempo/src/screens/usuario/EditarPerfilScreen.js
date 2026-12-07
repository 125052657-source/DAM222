import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import Screen from '../../components/Screen';
import Header from '../../components/Header';
import Avatar from '../../components/Avatar';
import Field from '../../components/Field';
import Button from '../../components/Button';
import InfoBox from '../../components/InfoBox';
import SectionTitle from '../../components/SectionTitle';
import { router } from 'expo-router';
import { colors, radius, spacing } from '../../theme';
import { useData } from '../../context/DataContext';

export default function EditarPerfilScreen() {
  const { usuarioActual, actualizarPerfil } = useData();
  const usuario = usuarioActual || { nombre: 'Haziel Cornejo', iniciales: 'HC' };

  const [nombre, setNombre] = useState(usuario.nombre || '');
  const [telefono, setTelefono] = useState(usuario.telefono || '');
  const [ubicacion, setUbicacion] = useState(usuario.ubicacion || '');
  const [bio, setBio] = useState(usuario.bio || '');
  const [correo, setCorreo] = useState(usuario.correo || '');

  const guardar = () => {
    if (nombre.trim().length < 3) {
      Alert.alert('Nombre incompleto', 'Escribe tu nombre completo.');
      return;
    }
    if (!correo.includes('@')) {
      Alert.alert('Correo inválido', 'Revisa tu correo electrónico.');
      return;
    }
    actualizarPerfil({
      nombre: nombre.trim(),
      telefono: telefono.trim(),
      ubicacion: ubicacion.trim(),
      bio: bio.trim(),
      correo: correo.trim(),
    });
    Alert.alert('Perfil actualizado', 'Tus datos se guardaron correctamente.');
    router.back();
  };

  return (
    <Screen>
      <Header title="Editar perfil" back />

      <Field label="Nombre completo *" value={nombre} onChangeText={setNombre} />
      <Field
        label="Correo electrónico *"
        value={correo}
        onChangeText={setCorreo}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Field label="Teléfono" value={telefono} onChangeText={setTelefono} keyboardType="phone-pad" />
      <Field label="Ubicación" value={ubicacion} onChangeText={setUbicacion} />
      <Field label="Biografía" value={bio} onChangeText={setBio} multiline />

      <Button label="Guardar cambios" onPress={guardar} />
      <Button label="Cancelar" variant="outline" onPress={() => router.back()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  photoRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
    borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border,
    padding: spacing.md, marginBottom: spacing.sm,
  },
  photoTitle: { fontSize: 14, fontWeight: '700', color: colors.text },
  photoSub: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
});
