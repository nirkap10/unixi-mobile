import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ActivityIndicator, StyleSheet, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { resolveQR } from '../src/api/qr';
import UnixiLogo from '../src/components/UnixiLogo';

export const QR_INPUT_PLACEHOLDER = 'enter the QR token';

export default function ScannerScreen() {
  const router = useRouter();
  const [qrToken, setQrToken] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!qrToken.trim()) return;
    setLoading(true);
    try {
      const user = await resolveQR(qrToken.trim());
      router.push({
        pathname: '/auth',
        params: { user: JSON.stringify(user) },
      });
    } catch {
      Alert.alert('Error', 'QR token not found. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <UnixiLogo width={140} height={34} />
      <Text style={styles.title}>Enter QR Token</Text>
      <Text style={styles.subtitle}>Type the token from your QR code</Text>

      <TextInput
        style={styles.input}
        placeholder={QR_INPUT_PLACEHOLDER}
        value={qrToken}
        onChangeText={setQrToken}
        autoCapitalize="none"
      />

      <TouchableOpacity
        testID="submit-button"
        style={[styles.button, (!qrToken.trim() || loading) && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={!qrToken.trim() || loading}
      >
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.buttonText}>Continue</Text>
        }
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', color: '#333', marginBottom: 8, marginTop: 32 },
  subtitle: { fontSize: 14, color: '#999', marginBottom: 32 },
  input: {
    borderWidth: 1, borderColor: '#ddd', borderRadius: 8,
    padding: 12, fontSize: 15, marginBottom: 16,
  },
  button: {
    backgroundColor: '#E31E24', borderRadius: 8,
    padding: 14, alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  buttonDisabled: { opacity: 0.4 },
});
