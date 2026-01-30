// features/likes/likesSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BlogLike {
  blogId: string;
  count: number;
  likedByCurrentUser: boolean;
}

interface LikesState {
  blogs: Record<string, BlogLike>;
}

// Initialize state from localStorage if available
const loadInitialState = (): LikesState => {
  if (typeof window !== 'undefined') {
    const savedLikes = localStorage.getItem('blogLikes');
    if (savedLikes) {
      try {
        const parsedLikes = JSON.parse(savedLikes);
        // Convert from simple count object to full BlogLike objects
        const formattedLikes: Record<string, BlogLike> = {};
        Object.keys(parsedLikes).forEach(id => {
          formattedLikes[id] = {
            blogId: id,
            count: parsedLikes[id],
            likedByCurrentUser: true
          };
        });
        return { blogs: formattedLikes };
      } catch (e) {
        console.error('Failed to parse likes from localStorage:', e);
      }
    }
  }
  return { blogs: {} };
};

const initialState: LikesState = loadInitialState();

const likesSlice = createSlice({
  name: 'likes',
  initialState,
  reducers: {
    toggleLike: (state, action: PayloadAction<string>) => {
      const blogId = action.payload;
      
      // If blog doesn't exist in state yet, initialize it
      if (!state.blogs[blogId]) {
        state.blogs[blogId] = {
          blogId,
          count: 1,
          likedByCurrentUser: true,
        };
      } else {
        const blog = state.blogs[blogId];
        
        // Toggle like status and update count
        if (blog.likedByCurrentUser) {
          blog.count = Math.max(0, blog.count - 1);
          blog.likedByCurrentUser = false;
          
          // If count is 0, remove the blog from state
          if (blog.count === 0) {
            delete state.blogs[blogId];
          }
        } else {
          blog.count += 1;
          blog.likedByCurrentUser = true;
        }
      }
      
      // Save to localStorage
      if (typeof window !== 'undefined') {
        const simpleLikes: Record<string, number> = {};
        Object.keys(state.blogs).forEach(id => {
          simpleLikes[id] = state.blogs[id].count;
        });
        localStorage.setItem('blogLikes', JSON.stringify(simpleLikes));
      }
    },
  },
});

export const { toggleLike } = likesSlice.actions;

// Selectors
export const selectBlogLike = (state: { likes: LikesState }, blogId: string) => 
  state.likes.blogs[blogId] || { blogId, count: 0, likedByCurrentUser: false };

export const selectAllLikes = (state: { likes: LikesState }) => state.likes.blogs;

export default likesSlice.reducer;