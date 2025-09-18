import { useAppBackground } from '@/components/hooks/app-background';
import { useI18n } from '@/components/hooks/i18n';
import { useThemeMode } from '@/components/hooks/theme';
import { historyStore } from '@/components/ui/historyStore';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, ImageBackground, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

type ThemeOption = 'light' | 'dark';

export default function SettingsScreen() {
  const router = useRouter();
  const { strings } = useI18n();
  const { mode, setMode } = useThemeMode();
  const { backgroundColor, setBackgroundColor } = useAppBackground();
  const [voice, setVoice] = React.useState<boolean>(false);
  const [theme, setTheme] = React.useState<ThemeOption>('dark');
  const [notifications, setNotifications] = React.useState<boolean>(true);
  const [dataSaver, setDataSaver] = React.useState<boolean>(false);

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <ImageBackground source={require('@/assets/images/splash-icon.png')} resizeMode="contain" style={styles.bg} imageStyle={{ opacity: 0.06 }} />
      <View style={styles.topBar}>
        <Text style={styles.brand}>🌿</Text>
        <Text style={styles.headerTitle}>{strings.settings.title}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>{strings.settings.voiceOutput}</Text>
        <View style={[styles.row, { alignItems: 'center' }]}>
          <Text style={styles.muted}>{strings.settings.voice}</Text>
          <View style={{ flex: 1 }} />
          <Switch value={voice} onValueChange={setVoice} thumbColor={voice ? '#2563eb' : '#374151'} trackColor={{ false: '#111827', true: '#3b82f6' }} />
        </View>

        <Text style={styles.sectionTitle}>{strings.settings.theme}</Text>
        <View style={styles.row}>
          <Chip text={strings.settings.lightTheme} active={mode === 'light'} onPress={() => setMode('light')} />
          <Chip text={strings.settings.darkTheme} active={mode === 'dark'} onPress={() => setMode('dark')} />
        </View>

        <Text style={styles.sectionTitle}>{strings.settings.preferences}</Text>
        <Text style={styles.sectionTitle}>{strings.settings.backgroundColor}</Text>
        <View style={styles.row}>
          {[
            { name: strings.settings.darkNavy, color: '#0f172a' },
            { name: strings.settings.charcoal, color: '#111827' },
            { name: strings.settings.black, color: '#000000' },
          ].map(opt => (
            <TouchableOpacity key={opt.color} onPress={() => setBackgroundColor(opt.color)} style={[styles.chip, backgroundColor === opt.color && styles.chipActive]}>
              <Text style={[styles.chipText, backgroundColor === opt.color && styles.chipTextActive]}>{opt.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={[styles.row, { alignItems: 'center' }]}>
          <Text style={styles.muted}>{strings.settings.notifications}</Text>
          <View style={{ flex: 1 }} />
          <Switch value={notifications} onValueChange={setNotifications} thumbColor={notifications ? '#2563eb' : '#374151'} trackColor={{ false: '#111827', true: '#3b82f6' }} />
        </View>
        <View style={[styles.row, { alignItems: 'center' }]}>
          <Text style={styles.muted}>{strings.settings.dataSaver}</Text>
          <View style={{ flex: 1 }} />
          <Switch value={dataSaver} onValueChange={setDataSaver} thumbColor={dataSaver ? '#2563eb' : '#374151'} trackColor={{ false: '#111827', true: '#3b82f6' }} />
        </View>

        <View style={{ height: 12 }} />
        <TouchableOpacity style={[styles.bigButton, styles.secondary]} onPress={() => {
          Alert.alert(strings.settings.clearHistoryTitle, strings.settings.clearHistoryConfirm, [
            { text: strings.settings.cancel, style: 'cancel' },
            { text: strings.settings.clear, style: 'destructive', onPress: () => historyStore.clear() },
          ]);
        }}> 
          <Text style={styles.secondaryText}>{strings.settings.clearHistory}</Text>
        </TouchableOpacity>

        <View style={{ height: 12 }} />
        <TouchableOpacity style={[styles.bigButton, styles.secondary]} onPress={() => router.push('/feedback')}> 
          <Text style={styles.secondaryText}>{strings.settings.feedback}</Text>
        </TouchableOpacity>

        <View style={{ height: 12 }} />
        <TouchableOpacity style={[styles.bigButton, styles.secondary]} onPress={() => router.push('/about')}> 
          <Text style={styles.secondaryText}>{strings.settings.about}</Text>
        </TouchableOpacity>

        <View style={{ height: 12 }} />
        <TouchableOpacity style={[styles.bigButton, styles.logout]} onPress={() => router.replace('/')}> 
          <Text style={styles.logoutText}>{strings.settings.logout}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Chip({ text, active, onPress }: { text: string; active: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', paddingTop: 16 },
  bg: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', paddingHorizontal: 16, paddingVertical: 12 },
  brand: { fontSize: 22, color: '#60a5fa' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '700', marginLeft: 8 },
  content: { paddingHorizontal: 16, paddingBottom: 24 },
  sectionTitle: { color: 'white', fontSize: 18, fontWeight: '700', marginBottom: 10, marginTop: 8 },
  muted: { color: '#94a3b8' },
  row: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  chip: { backgroundColor: '#1f2937', borderWidth: 1, borderColor: '#334155', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999 },
  chipActive: { backgroundColor: '#60a5fa', borderColor: '#3b82f6' },
  chipText: { color: '#cbd5e1', fontWeight: '700' },
  chipTextActive: { color: '#0b1020', fontWeight: '800' },
  bigButton: { paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  secondary: { backgroundColor: '#1f2937', borderWidth: 1, borderColor: '#334155' },
  secondaryText: { color: '#e2e8f0', fontWeight: '700', fontSize: 16 },
  logout: { backgroundColor: '#ef4444', borderWidth: 1, borderColor: '#b91c1c' },
  logoutText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});


