import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Post, Tab, AuthState } from '../types';

interface Store {
  auth: AuthState;
  activeTab: Tab;
  posts: Post[];
  isProfileModalOpen: boolean;
  isCameraModalOpen: boolean;
  isLoginModalOpen: boolean;
  setAuth: (auth: Partial<AuthState>) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (user: Partial<User>, password: string) => Promise<void>;
  logout: () => void;
  setActiveTab: (tab: Tab) => void;
  setPosts: (posts: Post[]) => void;
  toggleProfileModal: () => void;
  toggleCameraModal: () => void;
  toggleLoginModal: () => void;
  addPost: (post: Post) => void;
  deletePost: (postId: string) => void;
  toggleLike: (postId: string) => void;
  addComment: (postId: string, comment: Comment) => void;
  sharePost: (postId: string) => Promise<void>;
  updateProfile: (updates: Partial<User>) => void;
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      auth: {
        isAuthenticated: false,
        user: null,
        error: null,
      },
      activeTab: 'local',
      posts: [],
      isProfileModalOpen: false,
      isCameraModalOpen: false,
      isLoginModalOpen: false,

      setAuth: (auth) => set((state) => ({ auth: { ...state.auth, ...auth } })),

      updateProfile: (updates) => {
        set((state) => ({
          auth: {
            ...state.auth,
            user: state.auth.user ? { ...state.auth.user, ...updates } : null,
          },
        }));
      },

      login: async (email: string, password: string) => {
        try {
          await new Promise(resolve => setTimeout(resolve, 1000));
          const isAdmin = email.includes('admin');
          const user: User = {
            id: '1',
            name: isAdmin ? 'Admin User' : 'John Doe',
            username: isAdmin ? 'admin' : 'johndoe',
            email,
            avatar: `https://api.dicebear.com/7.x/avatars/svg?seed=${email}`,
            followers: 0,
            following: 0,
            posts: 0,
            role: isAdmin ? 'admin' : 'user',
            bio: '',
          };
          set({ auth: { isAuthenticated: true, user, error: null } });
        } catch (error) {
          set({ auth: { isAuthenticated: false, user: null, error: 'Invalid credentials' } });
        }
      },

      register: async (userData: Partial<User>, password: string) => {
        try {
          await new Promise(resolve => setTimeout(resolve, 1000));
          const user: User = {
            id: Date.now().toString(),
            name: userData.name!,
            username: userData.username!,
            email: userData.email!,
            avatar: `https://api.dicebear.com/7.x/avatars/svg?seed=${userData.email}`,
            followers: 0,
            following: 0,
            posts: 0,
            role: 'user',
            bio: '',
          };
          set({ auth: { isAuthenticated: true, user, error: null } });
        } catch (error) {
          set({ auth: { isAuthenticated: false, user: null, error: 'Registration failed' } });
        }
      },

      logout: () => {
        set({ auth: { isAuthenticated: false, user: null, error: null } });
      },

      setActiveTab: (tab) => set({ activeTab: tab }),
      setPosts: (posts) => set({ posts }),
      toggleProfileModal: () => set((state) => ({ isProfileModalOpen: !state.isProfileModalOpen })),
      toggleCameraModal: () => set((state) => ({ isCameraModalOpen: !state.isCameraModalOpen })),
      toggleLoginModal: () => set((state) => ({ isLoginModalOpen: !state.isLoginModalOpen })),

      deletePost: (postId) => {
        set((state) => ({
          posts: state.posts.filter((post) => post.id !== postId),
        }));
      },

      addPost: (post) => {
        const { auth } = get();
        if (!auth.user) return;
        
        const newPost = {
          ...post,
          author: auth.user,
          comments: [],
        };
        
        set((state) => ({
          posts: [newPost, ...state.posts],
          auth: {
            ...state.auth,
            user: state.auth.user ? {
              ...state.auth.user,
              posts: state.auth.user.posts + 1,
            } : null,
          },
        }));
      },

      toggleLike: (postId) => set((state) => ({
        posts: state.posts.map((post) =>
          post.id === postId
            ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
            : post
        ),
      })),

      addComment: (postId, comment) => set((state) => ({
        posts: state.posts.map((post) =>
          post.id === postId
            ? { ...post, comments: [...post.comments, comment] }
            : post
        ),
      })),

      sharePost: async (postId) => {
        const post = get().posts.find((p) => p.id === postId);
        if (!post) return;

        const shareData = {
          title: post.title,
          text: post.content,
          url: window.location.href,
        };

        try {
          if (navigator.share && navigator.canShare?.(shareData)) {
            await navigator.share(shareData);
          } else {
            await navigator.clipboard.writeText(`${shareData.title}\n\n${shareData.text}\n\n${shareData.url}`);
            console.log('Copied to clipboard');
          }
        } catch (error) {
          if (error instanceof Error && error.name !== 'AbortError') {
            console.error('Error sharing:', error);
          }
        }
      },
    }),
    {
      name: 'newzwrite-storage',
      partialize: (state) => ({
        auth: state.auth,
        posts: state.posts,
      }),
    }
  )
);