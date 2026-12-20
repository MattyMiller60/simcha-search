import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm, setSubmittedSearch } from '../features/search/searchSlice';

const SearchBar = () => {
    const searchTerm = useSelector((state) => state.search.searchTerm);
    const dispatch = useDispatch();
    const submittedSearch = useSelector((state) => state.search.submittedSearch);
    const handleSearch = (event) => {
    event.preventDefault();
    const cleanedSearch = searchTerm.trim();
    dispatch(setSubmittedSearch(cleanedSearch));
  }
    return(
        <>
        <form onSubmit={handleSearch}>
        <input 
        type='text' 
        placeholder='Search wedding inspiration...'
        value={searchTerm}
        onChange={(event) => dispatch(setSearchTerm(event.target.value))}
        />
        <button>Search</button>
        </form>
        {submittedSearch && <p>{`You searched for ${submittedSearch}`}</p>}
        </>
    )
}

export default SearchBar;