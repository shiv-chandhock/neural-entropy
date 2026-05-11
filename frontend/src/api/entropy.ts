import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- Response types ---

export interface BytesResponse {
  bytes: string;
  length: number;
  source: string;
}

export interface PasswordResponse {
  password: string;
  length: number;
  entropy_bits: number;
}

export interface KeyResponse {
  key: string;
  type: string;
  bits: number;
  source: string;
}

export interface HealthResponse {
  status: string;
}

// --- API functions ---

export async function generateBytes(n: number = 32): Promise<BytesResponse> {
  const response = await api.post<BytesResponse>(`/generate/bytes?n=${n}`);
  return response.data;
}

export async function generatePassword(length: number = 16): Promise<PasswordResponse> {
  const response = await api.post<PasswordResponse>(`/generate/password?length=${length}`);
  return response.data;
}

export async function generateKey(): Promise<KeyResponse> {
  const response = await api.post<KeyResponse>('/generate/key');
  return response.data;
}

export async function getHealth(): Promise<HealthResponse> {
  const response = await api.get<HealthResponse>('/health');
  return response.data;
}

export default api;
