import { useAppBackground } from '@/components/hooks/app-background';
import { useI18n } from '@/components/hooks/i18n';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, ImageBackground, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function FeedbackScreen() {
  const router = useRouter();
  const { strings } = useI18n();
  const [rating, setRating] = React.useState<number>(0);
  const [comment, setComment] = React.useState<string>('');
  const { backgroundColor } = useAppBackground();

  const onSubmit = () => {
    Alert.alert(strings.feedback.thankYou);
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <ImageBackground source={require('@/assets/images/splash-icon.png')} resizeMode="contain" style={styles.bg} imageStyle={{ opacity: 0.06 }} />
      <View style={styles.topBar}>
        <Text style={styles.brand}>🌿</Text>
        <Text style={styles.headerTitle}>{strings.feedback.title}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>{strings.feedback.rate}</Text>
        <View style={styles.row}>
          {[1,2,3,4,5].map(n => (
            <TouchableOpacity key={n} onPress={() => setRating(n)} style={[styles.star, rating >= n && styles.starActive]}>
              <Text style={[styles.starText, rating >= n && styles.starTextActive]}>★</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>{strings.feedback.comments}</Text>
        <TextInput
          value={comment}
          onChangeText={setComment}
          placeholder={strings.feedback.placeholder}
          placeholderTextColor="#64748b"
          style={[styles.input, { height: 120 }]}
          multiline
        />

        <View style={{ height: 12 }} />
        <TouchableOpacity style={[styles.bigButton, styles.primary]} onPress={onSubmit}>
          <Text style={styles.bigButtonText}>{strings.feedback.submit}</Text>
        </TouchableOpacity>
      </View>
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
  row: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  star: { backgroundColor: '#1f2937', borderWidth: 1, borderColor: '#334155', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8 },
  starActive: { backgroundColor: '#22c55e', borderColor: '#16a34a' },
  starText: { color: '#94a3b8', fontSize: 18, fontWeight: '800' },
  starTextActive: { color: '#052e16' },
  input: { backgroundColor: '#0b1220', borderWidth: 1, borderColor: '#1f2937', color: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12 },
  bigButton: { paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  primary: { backgroundColor: '#22c55e' },
  bigButtonText: { color: '#052e16', fontWeight: '800', fontSize: 16 },
})
