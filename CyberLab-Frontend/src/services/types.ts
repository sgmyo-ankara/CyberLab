export interface User {
  user_id: string;
  display_name: string;
  email?: string;
  score: number;
  rank: string;
  avatar_url: string | null;
  created_at?: string;
}

// TODO: avatar_url will be re-enabled with Cloudflare R2

export interface Template {
  name: string;
  docker_image: string;
  description: string;
  default_timeout: number;
  category: string;
  internal_port: number;
}

export interface Lab {
  id: string;
  template_name: string;
  status: 'running' | 'deleted' | 'stopped';
  subdomain: string;
  created_at: string;
  expires_at: string;
  is_solved?: boolean;
}

export interface FlagSubmitResponse {
  status: 'success' | 'already_solved';
  points?: number;
  new_score?: number;
  new_rank?: string;
  detail?: string;
}

export interface LeaderboardEntry {
  user_id: string;
  display_name: string;
  score: number;
  rank: string;
  avatar_url: string | null;
}

export interface ApiError {
  detail?: string;
  message?: string;
}
