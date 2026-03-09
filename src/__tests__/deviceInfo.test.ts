// Mock all three expo modules that getDeviceInfo depends on
jest.mock('expo-device', () => ({
  modelName: 'Pixel 6',
  osName: 'Android',
  osVersion: '13',
  manufacturer: 'Google',
}));

jest.mock('expo-application', () => ({
  nativeApplicationVersion: '1.0.0',
}));

jest.mock('expo-localization', () => ({
  getLocales: () => [{ languageTag: 'en-US' }],
}));

import { getDeviceInfo } from '../utils/deviceInfo';

describe('getDeviceInfo', () => {
  it('returns all fields from the expo modules', () => {
    const info = getDeviceInfo();
    expect(info).toEqual({
      model: 'Pixel 6',
      os: 'Android',
      osVersion: '13',
      manufacturer: 'Google',
      appVersion: '1.0.0',
      locale: 'en-US',
    });
  });

  it('falls back to "Unknown" for any null field', () => {
    jest.resetModules();

    jest.mock('expo-device', () => ({
      modelName: null,
      osName: null,
      osVersion: null,
      manufacturer: null,
    }));
    jest.mock('expo-application', () => ({
      nativeApplicationVersion: null,
    }));
    jest.mock('expo-localization', () => ({
      getLocales: () => [],
    }));

    const { getDeviceInfo: fresh } = require('../utils/deviceInfo');
    const info = fresh();

    expect(info.model).toBe('Unknown');
    expect(info.os).toBe('Unknown');
    expect(info.osVersion).toBe('Unknown');
    expect(info.manufacturer).toBe('Unknown');
    expect(info.appVersion).toBe('Unknown');
    expect(info.locale).toBe('Unknown');
  });
});
