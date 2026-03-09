import * as Device from 'expo-device';
import * as Application from 'expo-application';
import * as Localization from 'expo-localization';

export interface DeviceInfo {
  model: string;
  os: string;
  osVersion: string;
  appVersion: string;
  manufacturer: string;
  locale: string;
}

export function getDeviceInfo(): DeviceInfo {
  return {
    model: Device.modelName ?? 'Unknown',
    os: Device.osName ?? 'Unknown',
    osVersion: Device.osVersion ?? 'Unknown',
    appVersion: Application.nativeApplicationVersion ?? 'Unknown',
    manufacturer: Device.manufacturer ?? 'Unknown',
    locale: Localization.getLocales()[0]?.languageTag ?? 'Unknown',
  };
}
