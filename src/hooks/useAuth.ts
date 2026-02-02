import { useState, useEffect } from 'react';
import type { User } from '../types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking auth status
    const checkAuth = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setUser({
        id: '1',
        name: 'John Doe',
        username: 'johndoe',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=john',
        followers: 1234,
        following: 567,
        bio: 'Software developer & coffee enthusiast'
      });
      setLoading(false);
    };

    checkAuth();
  }, []);

  return { user, loading };
}