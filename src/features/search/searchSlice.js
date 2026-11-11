import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    searchTerm: '',
    submittedSearch: ''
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
        }
        
    },
})

export const {setSearchTerm, setSubmittedSearch } = searchSlice.actions;
export default searchSlice.reducer;