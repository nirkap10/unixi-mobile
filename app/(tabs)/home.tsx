import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

interface UserInfo {
  user_id: string;
  full_name: string;
  email: string;
  company: string;
  department: string;
  account_status: string;
  account_creation_date: string;
  last_login_time: string;
}

export default function HomeScreen() {
  const { user: userParam } = useLocalSearchParams();
  const user: UserInfo = JSON.parse(userParam as string);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Row label="Full Name" value={user.full_name} />
      <Row label="Email" value={user.email} />
      <Row label="Company" value={user.company} />
      <Row label="Department" value={user.department} />
      <Row label="User ID" value={user.user_id} />
      <Row label="Account Created" value={user.account_creation_date} />
    </ScrollView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, backgroundColor: '#fff', flexGrow: 1 },
  title: { fontSize: 22, fontWeight: '700', color: '#333', marginBottom: 24 },
  row: { marginBottom: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0', paddingBottom: 12 },
  label: { fontSize: 13, color: '#999', marginBottom: 2 },
  value: { fontSize: 15, color: '#333', fontWeight: '500' },
});
