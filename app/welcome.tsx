import { useAppBackground } from '@/components/hooks/app-background';
import { useI18n } from '@/components/hooks/i18n';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import React, { useState } from 'react';
import { Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type BottomTabKey = 'home' | 'scan' | 'report' | 'profile';


const dummyResult = {
  disease: 'Early Blight (Suspected)',
  confidence: 0.84,
  solutions: {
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
  },
};


export default function IndexScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<BottomTabKey>('home');
  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
  const [speaking, setSpeaking] = useState(false);
  const { language, setLanguage, strings } = useI18n();
  const { backgroundColor } = useAppBackground();
  

  const t = strings.home;

  const simulatePickFromCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') return;
    const result = await ImagePicker.launchCameraAsync({ allowsEditing: true, quality: 0.7 });
    if (!result.canceled) setSelectedImage(result.assets[0].uri);
  };

  const simulatePickFromLibrary = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') return;
    const result = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, quality: 0.7 });
    if (!result.canceled) setSelectedImage(result.assets[0].uri);
  };

  const onDetect = () => {
    router.push({ pathname: '/result', params: { uri: selectedImage } });
  };

  const diseaseMap: Record<string, string> = {
    en: 'Early Blight (Suspected)',
    hi: 'आरंभिक झुलसा (संदिग्ध)',
    te: 'ఆరంభ బ్లైట్ (అనుమానం)'
  };
  const disease = diseaseMap[language] ?? diseaseMap.en;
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

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <ImageBackground source={require('@/assets/images/splash-icon.png')} resizeMode="contain" style={styles.bg} imageStyle={{ opacity: 0.06 }} />

      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => setActiveTab('home')} style={styles.brandWrap}>
          <Text style={styles.brand}>🌿</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }} />
        <TouchableOpacity onPress={() => router.push('/history')} style={[styles.actionPill, styles.historyPill]}>
          <Text style={[styles.actionPillText, styles.historyPillText]}>{t.history}</Text>
        </TouchableOpacity>
        <View style={{ width: 8 }} />
        <TouchableOpacity onPress={() => router.push('/help')} style={[styles.actionPill, styles.helpPill]}>
          <Text style={[styles.actionPillText, styles.helpPillText]}>{t.help}</Text>
        </TouchableOpacity>
        <View style={{ width: 8 }} />
        <TouchableOpacity onPress={() => router.push('/settings')} style={[styles.iconBtn]}>
          <Text style={styles.iconBtnText}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'home' && (
          <View>
            <Text style={[styles.heroTitle, styles.heroCentered]}>{t.welcome}</Text>
            <View style={{ height: 8 }} />
            <Text style={[styles.muted, styles.center]}>{t.tagline}</Text>
            <View style={{ height: 16 }} />
            <Text style={styles.sectionTitle}>{t.quickActions}</Text>
            <View style={styles.row}>
              <TouchableOpacity style={[styles.card, styles.primaryCard]} onPress={simulatePickFromCamera}>
                <Text style={styles.cardTitle}>{t.takePhoto}</Text>
                <Text style={styles.cardDesc}>{t.takePhotoDesc}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.card, styles.uploadCard]} onPress={simulatePickFromLibrary}>
                <Text style={styles.cardTitleBlack}>{t.uploadPhoto}</Text>
                <Text style={styles.cardDescBlack}>{t.uploadPhotoDesc}</Text>
              </TouchableOpacity>
            </View>

            {selectedImage && (
              <View style={styles.previewWrap}>
                <Image source={{ uri: selectedImage }} style={styles.preview} />
              </View>
            )}

            <Text style={styles.sectionTitle}>{t.language}</Text>
            <View style={styles.row}>
              <TouchableOpacity onPress={() => setLanguage('en')} style={[styles.chip, language === 'en' && styles.chipActive]}>
                <Text style={[styles.chipText, language === 'en' && styles.chipTextActive]}>{strings.home.languageNames.en}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setLanguage('hi')} style={[styles.chip, language === 'hi' && styles.chipActive]}>
                <Text style={[styles.chipText, language === 'hi' && styles.chipTextActive]}>{strings.home.languageNames.hi}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setLanguage('te')} style={[styles.chip, language === 'te' && styles.chipActive]}>
                <Text style={[styles.chipText, language === 'te' && styles.chipTextActive]}>{strings.home.languageNames.te}</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={[styles.bigButton, styles.primary]}
              onPress={() => setActiveTab('report')}>
              <Text style={styles.bigButtonText}>{t.detectDisease}</Text>
            </TouchableOpacity>

            
          </View>
        )}

        {activeTab === 'scan' && (
          <View>
            <Text style={styles.sectionTitle}>{strings.scan.title}</Text>
            <Text style={styles.muted}>{strings.scan.instruction}</Text>
            <View style={{ height: 16 }} />
            <TouchableOpacity style={[styles.bigButton, styles.primary]}
              onPress={simulatePickFromCamera}>
              <Text style={styles.bigButtonText}>{strings.scan.openCamera}</Text>
            </TouchableOpacity>
            <View style={{ height: 12 }} />
            <TouchableOpacity style={[styles.bigButton, styles.primary]}
              onPress={simulatePickFromLibrary}>
              <Text style={styles.bigButtonTextBlack}>{strings.scan.uploadGallery}</Text>
            </TouchableOpacity>

            {selectedImage && (
              <View style={[styles.previewWrap, { marginTop: 16 }]}>
                <Image source={{ uri: selectedImage }} style={styles.preview} />
              </View>
            )}
          </View>
        )}

        {activeTab === 'report' && (
          <View>
            <Text style={styles.sectionTitle}>{strings.result.reviewImage}</Text>
            <View style={styles.previewWrap}>
              {selectedImage ? (
                <Image source={{ uri: selectedImage }} style={styles.preview} />
              ) : (
                <View style={[styles.preview, styles.previewPlaceholder]}>
                  <Text style={styles.muted}>{strings.result.noImageUploaded}</Text>
                </View>
              )}
            </View>

            <Text style={styles.sectionTitle}>{strings.result.disease}</Text>
            <View style={styles.cardResult}>
              <Text style={styles.resultTitle}>{strings.result.earlyBlight}</Text>
              <Text style={styles.resultMeta}>{strings.result.confidence}: {Math.round(dummyResult.confidence * 100)}%</Text>
            </View>

            <Text style={styles.sectionTitle}>{strings.result.solutionTreatment}</Text>
            <View style={styles.list}>
              {(dummyResult.solutions as any)[language].map((line: string, idx: number) => (
                <View key={idx} style={styles.tipItem}>
                  <Text style={styles.itemSubtitle}>• {line}</Text>
                </View>
              ))}
            </View>

            <View style={{ height: 16 }} />
            {!speaking ? (
              <TouchableOpacity style={[styles.bigButton, styles.primary]} onPress={speak}>
                <Text style={styles.bigButtonText}>{strings.result.voice}</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={[styles.bigButton, styles.stop]} onPress={stop}>
                <Text style={styles.stopText}>{strings.result.stop}</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {activeTab === 'profile' && (
          <View>
            <TouchableOpacity onPress={() => router.push('/profile')} style={styles.sectionTitleWrap}>
              <Text style={styles.sectionTitle}>{strings.profile.title}</Text>
            </TouchableOpacity>
            <View style={styles.profileCard}>
              <Text style={styles.itemTitle}>{strings.profile.viewOrEdit}</Text>
              <View style={{ height: 12 }} />
              <TouchableOpacity style={[styles.bigButton, styles.primary]} onPress={() => router.push('/profile')}>
                <Text style={styles.bigButtonText}>{strings.profile.view}</Text>
              </TouchableOpacity>
              <View style={{ height: 12 }} />
              <TouchableOpacity style={[styles.bigButton, styles.secondary]} onPress={() => router.push('/profile-edit')}>
                <Text style={styles.secondaryText}>{strings.profile.edit}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomBar}>
        <BottomTab text={strings.tabs.home} active={activeTab === 'home'} onPress={() => setActiveTab('home')} />
        <BottomTab text={strings.tabs.scan} active={activeTab === 'scan'} onPress={() => setActiveTab('scan')} />
        <BottomTab text={strings.tabs.report} active={activeTab === 'report'} onPress={() => setActiveTab('report')} />
        <BottomTab text={strings.tabs.profile} active={activeTab === 'profile'} onPress={() => setActiveTab('profile')} />
      </View>
    </View>
  );
}

function BottomTab({ text, active, onPress }: { text: string; active: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.tab} onPress={onPress} accessibilityRole="button">
      <Text style={[styles.tabText, active && styles.tabTextActive]}>{text}</Text>
      {active && <View style={styles.tabIndicator} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingTop: 16,
  },
  bg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  brand: {
    fontSize: 22,
    color: '#22c55e',
  },
  brandWrap: { padding: 4 },
  sectionTitleWrap: { alignSelf: 'flex-start' },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 90,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  card: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
  },
  primaryCard: {
    backgroundColor: '#22c55e',
  },
  secondaryCard: {
    backgroundColor: '#1f2937',
    borderWidth: 1,
    borderColor: '#334155',
  },
  uploadCard: {
    backgroundColor: '#22c55e',
    borderWidth: 1,
    borderColor: '#16a34a',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#052e16',
  },
  cardTitleBlack: {
    fontSize: 16,
    fontWeight: '800',
    color: '#000000',
  },
  cardDesc: {
    color: '#052e16',
    marginTop: 4,
  },
  cardDescBlack: {
    color: '#000000',
    marginTop: 4,
  },
  previewWrap: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  preview: {
    height: 180,
    width: '100%',
  },
  previewPlaceholder: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#0b1220' },
  sectionTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    marginTop: 8,
  },
  heroTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: '800',
  },
  list: {
    gap: 8,
  },
  listItem: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemTitle: {
    color: 'white',
    fontWeight: '700',
  },
  itemSubtitle: {
    color: '#cbd5e1',
    marginTop: 2,
  },
  itemMeta: {
    color: '#22c55e',
    fontWeight: '800',
  },
  itemMetaMuted: {
    color: '#64748b',
    marginTop: 2,
    fontSize: 12,
  },
  tipItem: {
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 14,
    padding: 14,
    gap: 6,
  },
  cardResult: { backgroundColor: '#111827', borderWidth: 1, borderColor: '#1f2937', borderRadius: 14, padding: 14 },
  resultTitle: { color: 'white', fontWeight: '800', fontSize: 16 },
  resultMeta: { color: '#22c55e', fontWeight: '700', marginTop: 6 },
  profileCard: {
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 16,
    padding: 16,
  },
  bigButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  primary: {
    backgroundColor: '#22c55e',
  },
  bigButtonText: {
    color: '#052e16',
    fontWeight: '800',
    fontSize: 16,
  },
  stop: {
    backgroundColor: '#ef4444',
    borderWidth: 1,
    borderColor: '#b91c1c',
  },
  stopText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
  },
  bigButtonTextBlack: {
    color: '#000000',
    fontWeight: '800',
    fontSize: 16,
  },
  secondary: {
    backgroundColor: '#1f2937',
    borderWidth: 1,
    borderColor: '#334155',
  },
  secondaryText: {
    color: '#e2e8f0',
    fontWeight: '700',
    fontSize: 16,
  },
  chip: {
    backgroundColor: '#1f2937',
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  chipActive: {
    backgroundColor: '#22c55e',
    borderColor: '#16a34a',
  },
  chipText: {
    color: '#cbd5e1',
    fontWeight: '700',
  },
  chipTextActive: {
    color: '#052e16',
    fontWeight: '800',
  },
  bottomBar: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: '#0b1220',
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tab: {
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  tabText: {
    color: '#94a3b8',
    fontWeight: '700',
  },
  tabTextActive: {
    color: '#22c55e',
  },
  tabIndicator: {
    marginTop: 4,
    width: 20,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#22c55e',
  },
  iconBtn: {
    backgroundColor: '#1f2937',
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  iconBtnText: {
    color: '#e2e8f0',
    fontWeight: '800',
  },
  actionPill: {
    backgroundColor: '#1f2937',
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  actionPillText: {
    color: '#e2e8f0',
    fontWeight: '800',
  },
  historyPill: {
    backgroundColor: '#22c55e',
    borderColor: '#16a34a',
  },
  historyPillText: {
    color: '#052e16',
  },
  helpPill: {
    backgroundColor: '#60a5fa',
    borderColor: '#3b82f6',
  },
  helpPillText: { color: '#0b1020', fontWeight: '800' },
  heroCentered: {
    textAlign: 'center',
    marginTop: 8,
  },
  center: {
    textAlign: 'center',
  },
  muted: {
    color: '#94a3b8',
  },
});


