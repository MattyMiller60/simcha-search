import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    searchTerm: '',
    submittedSearch: '',
    selectedCategory: 'All',
}

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
        },
        setSubmittedSearch: (state, action) => {
            state.submittedSearch = action.payload;
        },
        setSelectedCategory: (state, action) => {
            state.selectedCategory = action.payload;
        },
        
    },
})

export const {setSearchTerm, setSubmittedSearch, setSelectedCategory } = searchSlice.actions;
export default searchSlice.reducer;