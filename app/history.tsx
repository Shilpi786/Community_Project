import { useAppBackground } from '@/components/hooks/app-background';
import { useI18n } from '@/components/hooks/i18n';
import { historyStore, type HistoryEntry } from '@/components/ui/historyStore';
import { useFocusEffect, useRouter } from 'expo-router';
import React from 'react';
import { Image, ImageBackground, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const getSeedData = (language: string, strings: any) => [
  { 
    id: 'seed-1', 
    plant: strings.history.tomato, 
    disease: language === 'hi' ? 'आरंभिक झुलसा (बीज)' : 
             language === 'te' ? 'ఆరంభ బ్లైట్ (విత్తనం)' : 
             'Early Blight (seed)', 
    date: '2025-09-10 10:22', 
    uri: 'https://images.unsplash.com/photo-1545249390-00f07561f11e?q=80&w=200' 
  },
];

export default function HistoryScreen() {
  const router = useRouter();
  const { strings, language } = useI18n();
  const { backgroundColor } = useAppBackground();
  const [query, setQuery] = React.useState('');
  const seed = getSeedData(language, strings);
  const [items, setItems] = React.useState<HistoryEntry[]>(historyStore.getAll().length ? historyStore.getAll() : seed);

  useFocusEffect(
    React.useCallback(() => {
      const unsub = historyStore.subscribe(() => setItems(historyStore.getAll()));
      const currentSeed = getSeedData(language, strings);
      setItems(historyStore.getAll().length ? historyStore.getAll() : currentSeed);
      return () => unsub();
    }, [language, strings])
  );

  const filtered = React.useMemo(() => {
    const q = query.toLowerCase();
    return items.filter(h =>
      (h.disease?.toLowerCase() ?? '').includes(q) ||
      (h.date?.toLowerCase() ?? '').includes(q) ||
      (h.plant?.toLowerCase() ?? '').includes(q)
    );
  }, [query, items]);
  return (
    <View style={[styles.container, { backgroundColor }]}>
      <ImageBackground source={require('@/assets/images/splash-icon.png')} resizeMode="contain" style={styles.bg} imageStyle={{ opacity: 0.06 }} />
      <View style={styles.topBar}>
        <Text style={styles.brand}>🌿</Text>
        <Text style={styles.headerTitle}>{strings.history.title}</Text>
      </View>
      <View style={styles.searchRow}>
        <TextInput
          placeholder={strings.history.searchPlaceholder}
          placeholderTextColor="#64748b"
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
        />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.list}>
          {filtered.map(item => (
            <TouchableOpacity key={item.id} style={styles.listItem} onPress={() => router.push({ pathname: '/result', params: { uri: item.uri } })}>
              <Image source={{ uri: item.uri }} style={styles.thumb} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.itemTitle}>{item.plant}</Text>
                <Text style={styles.itemSubtitle}>{item.disease}</Text>
                <Text style={styles.itemMetaMuted}>{item.date}</Text>
              </View>
              <TouchableOpacity style={styles.reopenBtn} onPress={() => router.push({ pathname: '/result', params: { uri: item.uri } })}>
                <Text style={styles.reopenText}>{strings.history.reopen}</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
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
  searchRow: { paddingHorizontal: 16, paddingTop: 8 },
  searchInput: { backgroundColor: '#0b1220', borderWidth: 1, borderColor: '#1f2937', color: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12 },
  list: { gap: 8 },
  listItem: { backgroundColor: '#111827', borderWidth: 1, borderColor: '#1f2937', borderRadius: 14, padding: 10, flexDirection: 'row', alignItems: 'center' },
  itemTitle: { color: 'white', fontWeight: '700' },
  itemSubtitle: { color: '#cbd5e1', marginTop: 2 },
  itemMeta: { color: '#94a3b8' },
  itemMetaMuted: { color: '#64748b', marginTop: 2, fontSize: 12 },
  thumb: { width: 48, height: 48, borderRadius: 10, backgroundColor: '#0b1220' },
  reopenBtn: { backgroundColor: '#22c55e', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999 },
  reopenText: { color: '#052e16', fontWeight: '800' },
});



