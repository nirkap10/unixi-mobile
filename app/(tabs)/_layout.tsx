import { Tabs } from 'expo-router';
import { HomeIcon, DeviceIcon } from '../../src/components/icons';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#E31E24', tabBarInactiveTintColor: '#999' }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => <HomeIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="device"
        options={{
          title: 'Device',
          tabBarIcon: ({ focused }) => <DeviceIcon focused={focused} />,
        }}
      />
    </Tabs>
  );
}
