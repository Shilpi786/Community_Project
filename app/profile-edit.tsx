import { useAppBackground } from '@/components/hooks/app-background';
import { useI18n } from '@/components/hooks/i18n';
import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ProfileEditScreen() {
  const router = useRouter();
  const { strings } = useI18n();
  const { backgroundColor } = useAppBackground();
  const [name, setName] = React.useState(strings.profile.details.name);
  const [state, setState] = React.useState(strings.profile.details.state);
  const [district, setDistrict] = React.useState(strings.profile.details.district);
  const [address, setAddress] = React.useState(strings.profile.details.address);
  const [contact, setContact] = React.useState(strings.profile.details.contact);

  const onSave = () => {
    router.back();
  };

  return (
  <View style={[styles.container, { backgroundColor }] }>
      <ImageBackground source={require('@/assets/images/splash-icon.png')} resizeMode="contain" style={styles.bg} imageStyle={{ opacity: 0.06 }} />
      <View style={styles.topBar}>
        <Text style={styles.brand}>🌿</Text>
        <Text style={styles.headerTitle}>{strings.profile.editTitle}</Text>
      </View>

      <View style={styles.content}>
        <Field label={strings.profile.fields.name} value={name} onChangeText={setName} />
        <Field label={strings.profile.fields.state} value={state} onChangeText={setState} />
        <Field label={strings.profile.fields.district} value={district} onChangeText={setDistrict} />
        <Field label={strings.profile.fields.address} value={address} onChangeText={setAddress} multiline />
        <Field label={strings.profile.fields.contact} value={contact} onChangeText={setContact} keyboardType="phone-pad" />

        <View style={{ height: 12 }} />
        <TouchableOpacity style={[styles.bigButton, styles.primary]} onPress={onSave}>
          <Text style={styles.bigButtonText}>{strings.profile.save}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Field({ label, value, onChangeText, multiline, keyboardType }: any) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={styles.itemSubtitle}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        placeholderTextColor="#64748b"
        multiline={multiline}
        keyboardType={keyboardType}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', paddingTop: 16 },
  bg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', paddingHorizontal: 16, paddingVertical: 12 },
  brand: { fontSize: 22, color: '#22c55e' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '700', marginLeft: 8 },
  content: { paddingHorizontal: 16, paddingBottom: 24 },
  itemSubtitle: { color: '#cbd5e1', marginBottom: 6 },
  input: { backgroundColor: '#0b1220', borderWidth: 1, borderColor: '#1f2937', color: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12 },
  bigButton: { paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  primary: { backgroundColor: '#22c55e' },
  bigButtonText: { color: '#052e16', fontWeight: '800', fontSize: 16 },
});


