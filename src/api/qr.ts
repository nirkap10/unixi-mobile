import axios from 'axios';
import { Platform } from 'react-native';

// --- Types ---

interface QRPayload {
  url: string;
  qr_token: string;
}

export interface UserInfo {
  user_id: string;
  full_name: string;
  email: string;
  company: string;
  department: string;
  account_status: string;
  account_creation_date: string;
  last_login_time: string;
}

// --- Axios client ---

const BASE_URL = Platform.OS === 'android'
  ? 'http://10.0.2.2:8080'
  : 'http://localhost:8080';

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- Types ---

interface AuthResponse {
  authenticated: boolean;
}

// --- API calls ---

export async function resolveQR(qr_token: string): Promise<UserInfo> {
  const response = await client.post<UserInfo>('/qr/resolve', { qr_token });
  return response.data;
}

export async function validateAuth(user_id: string, password: string): Promise<AuthResponse> {
  const response = await client.post<AuthResponse>('/auth/validate', { user_id, password });
  return response.data;
}

