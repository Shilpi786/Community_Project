import { useAppBackground } from '@/components/hooks/app-background';
import { useI18n } from '@/components/hooks/i18n';
import { historyStore } from '@/components/ui/historyStore';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import React from 'react';
import { Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ResultScreen() {
  const router = useRouter();
  const { strings, language } = useI18n();
  const params = useLocalSearchParams<{ uri?: string }>();
  const uri = params?.uri as string | undefined;
  const [speaking, setSpeaking] = React.useState(false);
  const { backgroundColor } = useAppBackground();

  const diseaseMap: Record<string, string> = {
    en: 'Early Blight (Suspected)',
    hi: 'आरंभिक झुलसा (संदिग्ध)',
    te: 'ఆరంభ బ్లైట్ (అనుమానం)'
  };
  const disease = diseaseMap[language] ?? diseaseMap.en;
  const confidence = 0.84;
  const solutionsMap: Record<string, string[]> = {
    en: [
      'Remove heavily infected leaves to reduce spread.',
      'Improve air circulation; avoid overhead watering.',
      'Apply copper-based fungicide as a preventive measure.',
    ],
    hi: [
      'अत्यधिक संक्रमित पत्तियों को हटाएँ।',
      'हवा का प्रवाह बढ़ाएँ; ऊपर से पानी देने से बचें।',
      'तांबे-आधारित कवकनाशी का प्रयोग करें।',
    ],
    te: [
      'అత్యంత సంక్రమిత ఆకులను తొలగించండి.',
      'గాలి ప్రసరణను మెరుగుపరచండి; పై నుండి నీళ్లు పోయడం నివారించండి.',
      'రాగి ఆధారిత ఫంగిసైడ్ ను నివారకంగా ఉపయోగించండి.',
    ],
  };
  const solutions = solutionsMap[language] ?? solutionsMap.en;

  const localeMap: Record<string, string> = { en: 'en-US', hi: 'hi-IN', te: 'te-IN' };
  const speak = () => {
    if (speaking) return;
    const locale = localeMap[language] ?? 'en-US';
    const text = `${disease}. ${solutions.join(' ')}`;
    setSpeaking(true);
    Speech.speak(text, {
      language: locale,
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };
  const stop = () => {
    Speech.stop();
    setSpeaking(false);
  };

  React.useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);
  const reportDetails = [
    { label: strings.result.reportLabels.plant, value: strings.result.reportValues.tomato },
    { label: strings.result.reportLabels.detected, value: new Date().toLocaleString() },
    { label: strings.result.reportLabels.severity, value: strings.result.reportValues.moderate },
    { label: strings.result.reportLabels.modelVersion, value: strings.result.reportValues.version },
  ];

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <ImageBackground source={require('@/assets/images/splash-icon.png')} resizeMode="contain" style={styles.bg} imageStyle={{ opacity: 0.06 }} />

      <View style={styles.topBar}>
        <Text style={styles.brand}>🌿</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>{strings.result.reviewImage}</Text>
        <View style={styles.previewWrap}>
          {uri ? (
            <Image source={{ uri }} style={styles.preview} />
          ) : (
            <View style={[styles.preview, styles.previewPlaceholder]}>
              <Text style={styles.previewPlaceholderText}>{strings.result.noImageUploaded}</Text>
            </View>
          )}
        </View>

        <Text style={styles.sectionTitle}>{strings.result.aiAssessment}</Text>
        <View style={styles.card}>
          <Text style={styles.resultTitle}>{disease}</Text>
          <Text style={styles.resultMeta}>{strings.result.confidence}: {Math.round(confidence * 100)}%</Text>
        </View>

        <Text style={styles.sectionTitle}>{strings.result.actions}</Text>
        <View style={styles.list}> 
          {solutions.map((s, idx) => (
            <View key={idx} style={styles.tipItem}>
              <Text style={styles.itemSubtitle}>• {s}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 12 }} />
        {!speaking ? (
          <TouchableOpacity style={[styles.bigButton, styles.voice]} onPress={speak}>
            <Text style={styles.voiceText}>{strings.result.voice}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.bigButton, styles.stop]} onPress={stop}>
            <Text style={styles.stopText}>{strings.result.stop}</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.sectionTitle}>{strings.result.report}</Text>
        <View style={styles.card}>
          {reportDetails.map((r, idx) => (
            <View key={idx} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <Text style={styles.itemSubtitle}>{r.label}</Text>
              <Text style={styles.itemTitle}>{r.value}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 16 }} />
        <TouchableOpacity
          style={[styles.bigButton, styles.primary]}
          onPress={() => {
            historyStore.add({
              plant: strings.result.reportValues.tomato,
              disease,
              uri,
              confidence,
            });
            router.replace('/');
          }}
        > 
          <Text style={styles.bigButtonText}>{strings.result.done}</Text>
        </TouchableOpacity>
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
  sectionTitle: { color: 'white', fontSize: 18, fontWeight: '700', marginBottom: 10, marginTop: 8 },
  previewWrap: { marginBottom: 12, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)' },
  preview: { height: 260, width: '100%' },
  previewPlaceholder: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#0b1220' },
  previewPlaceholderText: { color: '#94a3b8' },
  card: { backgroundColor: '#111827', borderWidth: 1, borderColor: '#1f2937', borderRadius: 14, padding: 14 },
  resultTitle: { color: 'white', fontWeight: '800', fontSize: 16 },
  resultMeta: { color: '#22c55e', fontWeight: '700', marginTop: 6 },
  list: { gap: 8 },
  tipItem: { backgroundColor: '#0b1220', borderWidth: 1, borderColor: '#1f2937', borderRadius: 14, padding: 14, gap: 6 },
  bigButton: { paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  primary: { backgroundColor: '#22c55e' },
  voice: { backgroundColor: '#1f2937', borderWidth: 1, borderColor: '#334155' },
  voiceText: { color: '#e2e8f0', fontWeight: '800', fontSize: 16 },
  stop: { backgroundColor: '#ef4444', borderWidth: 1, borderColor: '#b91c1c' },
  stopText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  bigButtonText: { color: '#052e16', fontWeight: '800', fontSize: 16 },
  itemTitle: { color: 'white', fontWeight: '700' },
  itemSubtitle: { color: '#cbd5e1' },
});



