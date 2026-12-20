import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const weddingPosts = [
  {
        id: 1,
        title: 'My DIY terrarium centerpieces',
        category: 'Ideas',
        selftext: 'We made simple glass terrariums with moss, candles and tiny ferns. They cost less than half of traditional centerpieces.',
        author: 'gardenbride',
        score: 124,
        comments: 28,
        timeAgo: '2h',
        accent: 'sage',
  },
  {
        id: 2,
        title: 'How we blended both families into the ceremony',
        category: 'Traditions',
        selftext: 'We included a unity candle for our parents and wrote a short reading that honored each of our cultures.',
        author: 'newlywedNora',
        score: 89,
        comments: 16,
        timeAgo: '4h',
        accent: 'clay',
  },
  {
        id: 3,
        title: 'A planning timeline that actually worked',
        category: 'Resources',
        selftext: 'Sharing the month-by-month spreadsheet that kept us organized without making wedding planning take over our lives.',
        author: 'organized_soon',
        score: 203,
        comments: 41,
        timeAgo: '6h',
        accent: 'gold',
  },
  {
        id: 4,
        title: 'Need advice: rain plan for an outdoor ceremony',
        category: 'Community',
        selftext: 'Our venue is beautiful but entirely outdoors. What is the best way to prepare guests if the forecast changes?',
        author: 'raincheckbride',
        score: 47,
        comments: 35,
        timeAgo: '8h',
        accent: 'sky',
  },
  {
        id: 5,
        title: 'Modern takes on the Jewish seating tradition',
        category: 'Traditions',
        selftext: 'We adapted the traditional separate seating area so that all of our guests could feel included and comfortable.',
        author: 'mazeltogether',
        score: 72,
        comments: 19,
        timeAgo: '11h',
        accent: 'rose',
  },
  {
        id: 6,
        title: 'Our tiny backyard wedding photo gallery',
        category: 'Ideas',
        selftext: 'Thirty close friends, a string quartet and a garden full of family recipes made a very small day feel complete.',
        author: 'thelittleparty',
        score: 156,
        comments: 22,
        timeAgo: '1d',
        accent: 'lavender',
  },
];

const initialState = {
    posts: [],
    status: 'idle',
    error: null,
};

export const fetchPosts = createAsyncThunk(
    'posts/fetchPosts',
    async () => {
            await new Promise((resolve) => setTimeout(resolve, 300));
            return weddingPosts;
});

const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(fetchPosts.pending, (state) => {
    state.status = 'loading';
});
builder.addCase(fetchPosts.fulfilled, (state, action) => {
    state.status = 'succeeded';
    state.posts = action.payload;
});
builder.addCase(fetchPosts.rejected, (state, action) => {
    state.status = 'failed';
    state.error = action.error.message;
});
}
});

export default postsSlice.reducer;