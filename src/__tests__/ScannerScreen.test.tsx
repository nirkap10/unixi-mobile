import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Alert } from 'react-native';

// Mock expo-router before any imports
const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush }),
}));

// Mock the API
jest.mock('../api/qr', () => ({
  resolveQR: jest.fn(),
}));

// Mock react-native-svg so SVG components render without errors in Jest
jest.mock('react-native-svg', () => {
  const React = require('react');
  const mockComponent = (name: string) => (props: object) => React.createElement(name, props);
  return {
    __esModule: true,
    default: mockComponent('Svg'),
    Svg: mockComponent('Svg'),
    Path: mockComponent('Path'),
    G: mockComponent('G'),
    Rect: mockComponent('Rect'),
    Circle: mockComponent('Circle'),
    Polygon: mockComponent('Polygon'),
  };
});

import ScannerScreen, { QR_INPUT_PLACEHOLDER } from '../../app/index';
import { resolveQR } from '../api/qr';

const mockResolveQR = resolveQR as jest.Mock;

const mockUser = {
  user_id: 'u123',
  full_name: 'Nir Kaplan',
  email: 'nir@unixi.com',
  company: 'Unixi',
  department: 'R&D',
  account_status: 'active',
  account_creation_date: '2024-01-01',
  last_login_time: '2025-01-01',
};

describe('ScannerScreen — handleSubmit', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('button is disabled when the input is empty', () => {
    const { getByTestId } = render(<ScannerScreen />);
    expect(getByTestId('submit-button').props.accessibilityState?.disabled).toBe(true);
  });

  it('button is disabled when the input is only whitespace', () => {
    const { getByTestId, getByPlaceholderText } = render(<ScannerScreen />);
    fireEvent.changeText(getByPlaceholderText(QR_INPUT_PLACEHOLDER), '   ');
    expect(getByTestId('submit-button').props.accessibilityState?.disabled).toBe(true);
  });

  it('button becomes enabled when a valid token is typed', () => {
    const { getByTestId, getByPlaceholderText } = render(<ScannerScreen />);
    fireEvent.changeText(getByPlaceholderText(QR_INPUT_PLACEHOLDER), 'token-abc');
    expect(getByTestId('submit-button').props.accessibilityState?.disabled).toBeFalsy();
  });

  it('calls resolveQR with the trimmed token', async () => {
    mockResolveQR.mockResolvedValue(mockUser);
    const { getByPlaceholderText, getByText } = render(<ScannerScreen />);
    fireEvent.changeText(getByPlaceholderText(QR_INPUT_PLACEHOLDER), '  token-abc  ');
    fireEvent.press(getByText('Continue'));
    await waitFor(() => expect(mockResolveQR).toHaveBeenCalledWith('token-abc'));
  });

  it('navigates to /auth with user JSON on success', async () => {
    mockResolveQR.mockResolvedValue(mockUser);
    const { getByPlaceholderText, getByText } = render(<ScannerScreen />);
    fireEvent.changeText(getByPlaceholderText(QR_INPUT_PLACEHOLDER), 'token-abc');
    fireEvent.press(getByText('Continue'));
    await waitFor(() =>
      expect(mockPush).toHaveBeenCalledWith({
        pathname: '/auth',
        params: { user: JSON.stringify(mockUser) },
      })
    );
  });

  it('shows an alert when resolveQR fails', async () => {
    mockResolveQR.mockRejectedValue(new Error('Not found'));
    const alertSpy = jest.spyOn(Alert, 'alert');
    const { getByPlaceholderText, getByText } = render(<ScannerScreen />);
    fireEvent.changeText(getByPlaceholderText(QR_INPUT_PLACEHOLDER), 'bad-token');
    fireEvent.press(getByText('Continue'));
    await waitFor(() =>
      expect(alertSpy).toHaveBeenCalledWith('Error', 'QR token not found. Try again.')
    );
  });
});
