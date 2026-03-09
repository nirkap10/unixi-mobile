import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function ErrorScreen() {
  const router = useRouter();
  const { user, attempts } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>✗</Text>
      <Text style={styles.title}>Error</Text>
      <Text style={styles.message}>Password incorrect</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace({
          pathname: '/auth',
          params: { user, attempts },
        })}
      >
        <Text style={styles.buttonText}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 24 },
  icon: { fontSize: 64, color: '#E31E24', marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '700', color: '#E31E24', marginBottom: 8 },
  message: { fontSize: 16, color: '#555', marginBottom: 48 },
  button: {
    backgroundColor: '#E31E24', borderRadius: 8,
    paddingVertical: 14, paddingHorizontal: 48,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
