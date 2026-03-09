import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ActivityIndicator, StyleSheet,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { validateAuth, UserInfo } from '../src/api/qr';
import UnixiLogo from '../src/components/UnixiLogo';

const MAX_ATTEMPTS = 3;

export default function AuthScreen() {
  const router = useRouter();
  const { user: userParam, attempts: attemptsParam } = useLocalSearchParams();
  const user: UserInfo = JSON.parse(userParam as string);
  const attempts = Number(attemptsParam ?? 0);

  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setLoading(true);
    try {
      const result = await validateAuth(user.user_id, password);
      if (result.authenticated) {
        router.replace({
          pathname: '/(tabs)/home',
          params: { user: JSON.stringify(user) },
        });
      } else {
        const newAttempts = attempts + 1;
        if (newAttempts >= MAX_ATTEMPTS) {
          router.dismissAll();
          router.replace({ pathname: '/' });
        } else {
          router.push({
            pathname: '/error',
            params: { user: JSON.stringify(user), attempts: newAttempts },
          });
        }
      }
    } catch {
      const newAttempts = attempts + 1;
      if (newAttempts >= MAX_ATTEMPTS) {
        router.dismissAll();
        router.replace({ pathname: '/' });
      } else {
        router.push({
          pathname: '/error',
          params: { user: JSON.stringify(user), attempts: newAttempts },
        });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <UnixiLogo width={140} height={34} />
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.name}>{user.full_name}</Text>
      {attempts > 0 && (
        <Text style={styles.attemptsText}>
          {MAX_ATTEMPTS - attempts} attempt{MAX_ATTEMPTS - attempts !== 1 ? 's' : ''} remaining
        </Text>
      )}

      <TextInput
        style={styles.input}
        placeholder="Enter password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        testID="login-button"
        style={[styles.button, (!password.trim() || loading) && styles.buttonDisabled]}
        onPress={handleLogin}
        disabled={!password.trim() || loading}
      >
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.buttonText}>Login</Text>
        }
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#fff', gap: 8 },
  title: { fontSize: 22, fontWeight: '700', color: '#333' },
  name: { fontSize: 18, color: '#555' },
  attemptsText: { fontSize: 13, color: '#999', marginBottom: 16 },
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
