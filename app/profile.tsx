import { useAppBackground } from '@/components/hooks/app-background';
import { useI18n } from '@/components/hooks/i18n';
import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const router = useRouter();
  const { strings } = useI18n();
  const { backgroundColor } = useAppBackground();
  const profile = {
    name: strings.profile.details.name,
    state: strings.profile.details.state,
    district: strings.profile.details.district,
    address: strings.profile.details.address,
    contact: strings.profile.details.contact,
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <ImageBackground source={require('@/assets/images/splash-icon.png')} resizeMode="contain" style={styles.bg} imageStyle={{ opacity: 0.06 }} />
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.replace('/')} style={styles.brandWrap}>
          <Text style={styles.brand}>🌿</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{strings.profile.title}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Row label={strings.profile.fields.name} value={profile.name} />
          <Row label={strings.profile.fields.state} value={profile.state} />
          <Row label={strings.profile.fields.district} value={profile.district} />
          <Row label={strings.profile.fields.address} value={profile.address} />
          <Row label={strings.profile.fields.contact} value={profile.contact} />
        </View>

        <View style={{ height: 12 }} />
        <TouchableOpacity style={[styles.bigButton, styles.primary]} onPress={() => router.push('/profile-edit')}>
          <Text style={styles.bigButtonText}>{strings.profile.edit}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.rowItem}>
      <Text style={styles.itemSubtitle}>{label}</Text>
      <Text style={styles.itemTitle}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', paddingTop: 16 },
  bg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', paddingHorizontal: 16, paddingVertical: 12 },
  brand: { fontSize: 22, color: '#22c55e' },
  brandWrap: { padding: 4 },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '700', marginLeft: 8 },
  content: { paddingHorizontal: 16, paddingBottom: 24 },
  card: { backgroundColor: '#111827', borderWidth: 1, borderColor: '#1f2937', borderRadius: 14, padding: 14 },
  rowItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  itemTitle: { color: 'white', fontWeight: '700' },
  itemSubtitle: { color: '#cbd5e1' },
  bigButton: { paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  primary: { backgroundColor: '#22c55e' },
  bigButtonText: { color: '#052e16', fontWeight: '800', fontSize: 16 },
});


