import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { getDeviceInfo } from '../../src/utils/deviceInfo';

export default function DeviceScreen() {
  const device = getDeviceInfo();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Device Information</Text>
      <Row label="Model" value={device.model} />
      <Row label="Operating System" value={device.os} />
      <Row label="OS Version" value={device.osVersion} />
      <Row label="Manufacturer" value={device.manufacturer} />
      <Row label="App Version" value={device.appVersion} />
      <Row label="Language / Locale" value={device.locale} />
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
