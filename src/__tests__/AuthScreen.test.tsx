import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';

const mockPush = jest.fn();
const mockReplace = jest.fn();
const mockDismissAll = jest.fn();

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

// mockAttempts is read at render time (inside useLocalSearchParams), so changing
// it between tests works correctly despite jest.mock hoisting
let mockAttempts = '0';

jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, replace: mockReplace, dismissAll: mockDismissAll }),
  useLocalSearchParams: () => ({
    user: JSON.stringify(mockUser),
    attempts: mockAttempts,
  }),
}));

jest.mock('../api/qr', () => ({
  validateAuth: jest.fn(),
}));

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

import AuthScreen from '../../app/auth';
import { validateAuth } from '../api/qr';

const mockValidateAuth = validateAuth as jest.Mock;

describe('AuthScreen — button disabled state', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAttempts = '0';
  });

  it('login button is disabled when password is empty', () => {
    const { getByTestId } = render(<AuthScreen />);
    expect(getByTestId('login-button').props.accessibilityState?.disabled).toBe(true);
  });

  it('login button is disabled when password is only whitespace', () => {
    const { getByTestId, getByPlaceholderText } = render(<AuthScreen />);
    fireEvent.changeText(getByPlaceholderText('Enter password'), '   ');
    expect(getByTestId('login-button').props.accessibilityState?.disabled).toBe(true);
  });

  it('login button becomes enabled when password is typed', () => {
    const { getByTestId, getByPlaceholderText } = render(<AuthScreen />);
    fireEvent.changeText(getByPlaceholderText('Enter password'), 'secret');
    expect(getByTestId('login-button').props.accessibilityState?.disabled).toBeFalsy();
  });
});

describe('AuthScreen — handleLogin', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAttempts = '0';
  });

  it('navigates to home on successful authentication', async () => {
    mockValidateAuth.mockResolvedValue({ authenticated: true });
    const { getByPlaceholderText, getByText } = render(<AuthScreen />);
    fireEvent.changeText(getByPlaceholderText('Enter password'), 'correct');
    fireEvent.press(getByText('Login'));
    await waitFor(() =>
      expect(mockReplace).toHaveBeenCalledWith({
        pathname: '/(tabs)/home',
        params: { user: JSON.stringify(mockUser) },
      })
    );
  });

  it('pushes to error screen on wrong password (attempts 0 → 1)', async () => {
    mockAttempts = '0';
    mockValidateAuth.mockResolvedValue({ authenticated: false });
    const { getByPlaceholderText, getByText } = render(<AuthScreen />);
    fireEvent.changeText(getByPlaceholderText('Enter password'), 'wrong');
    fireEvent.press(getByText('Login'));
    await waitFor(() =>
      expect(mockPush).toHaveBeenCalledWith({
        pathname: '/error',
        params: { user: JSON.stringify(mockUser), attempts: 1 },
      })
    );
  });

  it('locks out and clears stack on 3rd wrong password', async () => {
    mockAttempts = '2';
    mockValidateAuth.mockResolvedValue({ authenticated: false });
    const { getByPlaceholderText, getByText } = render(<AuthScreen />);
    fireEvent.changeText(getByPlaceholderText('Enter password'), 'wrong');
    fireEvent.press(getByText('Login'));
    await waitFor(() => expect(mockDismissAll).toHaveBeenCalled());
    expect(mockReplace).toHaveBeenCalledWith({ pathname: '/' });
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('pushes to error on network error before lockout', async () => {
    mockAttempts = '1';
    mockValidateAuth.mockRejectedValue(new Error('Network Error'));
    const { getByPlaceholderText, getByText } = render(<AuthScreen />);
    fireEvent.changeText(getByPlaceholderText('Enter password'), 'any');
    fireEvent.press(getByText('Login'));
    await waitFor(() =>
      expect(mockPush).toHaveBeenCalledWith({
        pathname: '/error',
        params: { user: JSON.stringify(mockUser), attempts: 2 },
      })
    );
  });

  it('locks out on network error when at max attempts', async () => {
    mockAttempts = '2';
    mockValidateAuth.mockRejectedValue(new Error('Network Error'));
    const { getByPlaceholderText, getByText } = render(<AuthScreen />);
    fireEvent.changeText(getByPlaceholderText('Enter password'), 'any');
    fireEvent.press(getByText('Login'));
    await waitFor(() => expect(mockDismissAll).toHaveBeenCalled());
    expect(mockReplace).toHaveBeenCalledWith({ pathname: '/' });
  });
});

describe('AuthScreen — attempts display', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('does not show attempts text on first visit (0 attempts)', () => {
    mockAttempts = '0';
    const { queryByText } = render(<AuthScreen />);
    expect(queryByText(/remaining/)).toBeNull();
  });

  it('shows "2 attempts remaining" after 1 failure', () => {
    mockAttempts = '1';
    const { getByText } = render(<AuthScreen />);
    expect(getByText('2 attempts remaining')).toBeTruthy();
  });

  it('shows "1 attempt remaining" after 2 failures', () => {
    mockAttempts = '2';
    const { getByText } = render(<AuthScreen />);
    expect(getByText('1 attempt remaining')).toBeTruthy();
  });
});
