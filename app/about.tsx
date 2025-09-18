import { useAppBackground } from '@/components/hooks/app-background';
import { useI18n } from '@/components/hooks/i18n';
import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AboutScreen() {
  const router = useRouter();
  const { backgroundColor } = useAppBackground();
  const { strings } = useI18n();
  return (
    <View style={[styles.container, { backgroundColor }]}>
      <ImageBackground source={require('@/assets/images/splash-icon.png')} resizeMode="contain" style={styles.bg} imageStyle={{ opacity: 0.06 }} />
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.brandWrap}>
          <Text style={styles.brand}>ℹ️</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{strings.about.title}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>{strings.about.appName}</Text>
        <Text style={styles.muted}>{strings.about.version} 1.0.0</Text>
        <View style={{ height: 12 }} />
        <Text style={styles.muted}>
          {strings.about.description}
        </Text>
        <View style={{ height: 12 }} />
        <TouchableOpacity style={[styles.bigButton, styles.secondary]} onPress={() => Linking.openURL('mailto:support@example.com')}>
          <Text style={styles.secondaryText}>{strings.about.contactSupport}</Text>
        </TouchableOpacity>
        <View style={{ height: 12 }} />
        <TouchableOpacity style={[styles.bigButton, styles.secondary]} onPress={() => Linking.openURL('https://example.com/privacy')}>
          <Text style={styles.secondaryText}>{strings.about.privacyPolicy}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', paddingTop: 16 },
  bg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', paddingHorizontal: 16, paddingVertical: 12 },
  brand: { fontSize: 22, color: '#60a5fa' },
  brandWrap: { padding: 4 },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '700', marginLeft: 8 },
  content: { paddingHorizontal: 16, paddingBottom: 24 },
  sectionTitle: { color: 'white', fontSize: 18, fontWeight: '700', marginBottom: 10, marginTop: 8 },
  muted: { color: '#94a3b8' },
  bigButton: { paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  secondary: { backgroundColor: '#1f2937', borderWidth: 1, borderColor: '#334155' },
  secondaryText: { color: '#e2e8f0', fontWeight: '700', fontSize: 16 },
});


