import { describe, expect, it } from 'vitest';
import searchReducer, {
  setSearchTerm,
  setSubmittedSearch,
  setSelectedCategory,
} from './searchSlice';

describe('searchSlice', () => {
  it('stores and submits a search term', () => {
    let state = searchReducer(undefined, setSearchTerm('centerpieces'));
    state = searchReducer(state, setSubmittedSearch('centerpieces'));

    expect(state.searchTerm).toBe('centerpieces');
    expect(state.submittedSearch).toBe('centerpieces');
  });

  it('updates the selected category', () => {
    const state = searchReducer(undefined, setSelectedCategory('Ideas'));
    expect(state.selectedCategory).toBe('Ideas');
  });
});
