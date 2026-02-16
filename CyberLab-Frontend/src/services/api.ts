import { auth } from './firebase';
import { User, Template, Lab, LeaderboardEntry, FlagSubmitResponse } from './types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Ortak Header Oluşturucu
 * Authorization ve Cloudflare Turnstile token'larını yönetir.
 */
const getHeaders = async (): Promise<HeadersInit> => {
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Not authenticated');
  
  const token = await currentUser.getIdToken();
  
  // Login/Signup sayfasında kaydettiğimiz tek kullanımlık Cloudflare token'ı
  const cfToken = localStorage.getItem('cf_turnstile_token');

  const headers: HeadersInit = {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  };

  // Eğer token varsa header'a ekle
  if (cfToken) {
    headers['x-cf-token'] = cfToken;
  }

  return headers;
};

// -------------------------------------------------------------------------
// Auth & User
// -------------------------------------------------------------------------

export const getAuthMe = async (): Promise<User> => {
  const headers = await getHeaders();
  const res = await fetch(`${API_BASE_URL}/auth/me`, { headers });
  
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.detail || 'Failed to fetch auth user');
  }

  localStorage.removeItem('cf_turnstile_token');
  
  return res.json();
};

export const getUserProfile = async (): Promise<User> => {
  const headers = await getHeaders();
  const res = await fetch(`${API_BASE_URL}/user/me`, { headers });
  if (!res.ok) throw new Error('Failed to fetch user profile');
  return res.json();
};

export const updateUserProfile = async (data: { username?: string; }): Promise<User> => {
  const headers = await getHeaders();
  const res = await fetch(`${API_BASE_URL}/user/update`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.detail || errorData.message || 'Update failed');
  }
  return res.json();
};

export const getLeaderboard = async (): Promise<LeaderboardEntry[]> => {
  const headers = await getHeaders();
  try {
    const res = await fetch(`${API_BASE_URL}/user/leaderboard`, { headers });
    if (!res.ok) {
      const errorText = await res.text();
      console.error("Leaderboard fetch failed:", res.status, errorText);
      throw new Error(`Failed to fetch leaderboard (Status: ${res.status})`);
    }
    const data = await res.json();
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.data)) return data.data;
    return [];
  } catch (error) {
    console.error("Error in getLeaderboard:", error);
    throw error;
  }
};

// -------------------------------------------------------------------------
// Templates
// -------------------------------------------------------------------------

export const getTemplates = async (): Promise<Template[]> => {
  const headers = await getHeaders();
  const res = await fetch(`${API_BASE_URL}/templates/`, { headers });
  if (!res.ok) throw new Error('Failed to fetch templates');
  return res.json();
};

// -------------------------------------------------------------------------
// Labs
// -------------------------------------------------------------------------

export const getActiveLabs = async (): Promise<Lab[]> => {
  const headers = await getHeaders();
  const res = await fetch(`${API_BASE_URL}/labs/`, { headers });
  if (!res.ok) throw new Error('Failed to fetch active labs');
  return res.json();
};

export const getLabByTemplate = async (templateName: string): Promise<Lab | any> => {
  const headers = await getHeaders();
  const res = await fetch(`${API_BASE_URL}/labs/${templateName}`, { headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || 'Failed to fetch lab');
  return data;
};

export const startLab = async (templateName: string): Promise<Lab> => {
  const headers = await getHeaders();
  const res = await fetch(`${API_BASE_URL}/labs/start`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ template_name: templateName }),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || 'Failed to start lab. Limit might be reached.');
  }
  return res.json();
};

export const stopLab = async (labId: string): Promise<{ lab_id: string; status: string }> => {
  const headers = await getHeaders();
  const res = await fetch(`${API_BASE_URL}/labs/stop/${labId}`, {
    method: 'POST',
    headers,
  });
  if (!res.ok) throw new Error('Failed to stop lab');
  return res.json();
};

// -------------------------------------------------------------------------
// Flags
// -------------------------------------------------------------------------

export const submitFlag = async (templateName: string, flag: string): Promise<FlagSubmitResponse> => {
  const headers = await getHeaders();
  const res = await fetch(`${API_BASE_URL}/flags/submit`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ template_name: templateName, flag }),
  });
  
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || 'Invalid flag or submission failed');
  }
  return data;
};

// -------------------------------------------------------------------------
// Utilities
// -------------------------------------------------------------------------

export const checkUsernameAvailability = async (
  username: string
): Promise<{ available: boolean; reason?: string }> => {
  const res = await fetch(
    `${API_BASE_URL}/user/username-available?username=${encodeURIComponent(username)}`
  );
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || data.reason || 'Username check failed');
  return data;
};