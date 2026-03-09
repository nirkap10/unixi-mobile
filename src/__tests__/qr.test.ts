// Mock axios before any imports — jest.mock is hoisted to the top automatically
jest.mock('axios', () => ({
  create: jest.fn(() => ({
    post: jest.fn(),
  })),
}));

import axios from 'axios';
import { resolveQR, validateAuth } from '../api/qr';

// axios.create() was called once when qr.ts loaded — this gets the mock client it returned
const getMockPost = (): jest.Mock =>
  (axios.create as jest.Mock).mock.results[0].value.post;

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

describe('resolveQR', () => {
  beforeEach(() => {
    getMockPost().mockReset();
  });

  it('sends POST to /qr/resolve with the token', async () => {
    getMockPost().mockResolvedValue({ data: mockUser });
    await resolveQR('token-abc');
    expect(getMockPost()).toHaveBeenCalledWith('/qr/resolve', { qr_token: 'token-abc' });
  });

  it('returns the user object from the response', async () => {
    getMockPost().mockResolvedValue({ data: mockUser });
    const result = await resolveQR('token-abc');
    expect(result).toEqual(mockUser);
  });

  it('throws when the API returns an error', async () => {
    getMockPost().mockRejectedValue(new Error('QR not found'));
    await expect(resolveQR('bad-token')).rejects.toThrow('QR not found');
  });
});

describe('validateAuth', () => {
  beforeEach(() => {
    getMockPost().mockReset();
  });

  it('sends POST to /auth/validate with user_id and password', async () => {
    getMockPost().mockResolvedValue({ data: { authenticated: true } });
    await validateAuth('u123', 'secret');
    expect(getMockPost()).toHaveBeenCalledWith('/auth/validate', {
      user_id: 'u123',
      password: 'secret',
    });
  });

  it('returns authenticated: true on correct password', async () => {
    getMockPost().mockResolvedValue({ data: { authenticated: true } });
    const result = await validateAuth('u123', 'correct');
    expect(result.authenticated).toBe(true);
  });

  it('returns authenticated: false on wrong password', async () => {
    getMockPost().mockResolvedValue({ data: { authenticated: false } });
    const result = await validateAuth('u123', 'wrong');
    expect(result.authenticated).toBe(false);
  });

  it('throws on network error', async () => {
    getMockPost().mockRejectedValue(new Error('Network Error'));
    await expect(validateAuth('u123', 'any')).rejects.toThrow('Network Error');
  });
});
