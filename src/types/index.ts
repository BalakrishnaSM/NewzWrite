export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio?: string;
  followers: number;
  following: number;
  posts: number;
  email: string;
  role?: 'user' | 'admin';
}

export interface Post {
  id: string;
  userId: string;
  title: string;
  content: string;
  category: 'local' | 'international' | 'sports' | 'research';
  media?: {
    type: 'image' | 'video';
    url: string;
  }[];
  timestamp: string;
  likes: number;
  comments: Comment[];
  isLiked?: boolean;
  author?: User;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  content: string;
  timestamp: string;
  author?: User;
}

export type Tab = 'local' | 'international' | 'create' | 'sports' | 'research';

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  error: string | null;
}