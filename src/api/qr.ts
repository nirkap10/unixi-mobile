import axios from 'axios';

// --- Types ---

interface QRPayload {
  url: string;
  qr_token: string;
}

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

// --- Axios client ---

const client = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- API call ---

async function resolveQR(qr_token: string): Promise<UserInfo> {
  const response = await client.post<UserInfo>('/qr/resolve', { qr_token });
  return response.data;
}

resolveQR('qr_demo_1').then(console.log).catch(console.error);