import { useAppBackground } from '@/components/hooks/app-background';
import { useI18n } from '@/components/hooks/i18n';
import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HelpScreen() {
  const { strings } = useI18n();
  const router = useRouter();
  const { backgroundColor } = useAppBackground();
  return (
    <View style={[styles.container, { backgroundColor }]}>
      <ImageBackground source={require('@/assets/images/splash-icon.png')} resizeMode="contain" style={styles.bg} imageStyle={{ opacity: 0.06 }} />
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.replace('/')} style={styles.brandWrap}>
          <Text style={styles.brand}>🌿</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{strings.help.title}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>{strings.help.howTo}</Text>
        <Text style={styles.muted}>• {strings.help.tip1}</Text>
        <Text style={styles.muted}>• {strings.help.tip2}</Text>
        <Text style={styles.muted}>• {strings.help.tip4}</Text>

        <View style={{ height: 12 }} />
        <Text style={styles.sectionTitle}>{strings.help.steps}</Text>
        <Text style={styles.muted}>1) {strings.help.step1}</Text>
        <Text style={styles.muted}>2) {strings.help.step2}</Text>
        <Text style={styles.muted}>3) {strings.help.step3}</Text>
        <Text style={styles.muted}>4) {strings.help.step4}</Text>

        <View style={{ height: 12 }} />
        <Text style={styles.sectionTitle}>{strings.help.tips}</Text>
        <Text style={styles.muted}>• {strings.help.tip1}</Text>
        <Text style={styles.muted}>• {strings.help.tip2}</Text>
        <Text style={styles.muted}>• {strings.help.tip3}</Text>

        <View style={{ height: 12 }} />
        <Text style={styles.sectionTitle}>{strings.help.needMore}</Text>
        <Text style={styles.muted} onPress={() => Linking.openURL('mailto:support@example.com')}>{strings.help.email}</Text>
      </View>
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
  sectionTitle: { color: 'white', fontSize: 18, fontWeight: '700', marginBottom: 10, marginTop: 8 },
  muted: { color: '#94a3b8', marginBottom: 6 },
});


