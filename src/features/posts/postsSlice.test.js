import { describe, expect, it } from 'vitest';
import postsReducer, { fetchPosts } from './postsSlice';

describe('postsSlice', () => {
  it('marks posts as loading', () => {
    const state = postsReducer(undefined, fetchPosts.pending());
    expect(state.status).toBe('loading');
  });

  it('stores local posts when loading succeeds', () => {
    const samplePosts = [{ id: 1, title: 'My centerpiece idea' }];
    const state = postsReducer(undefined, fetchPosts.fulfilled(samplePosts));

    expect(state.status).toBe('succeeded');
    expect(state.posts).toEqual(samplePosts);
  });
});
