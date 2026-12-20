import { useDispatch, useSelector } from 'react-redux';
import { setSelectedCategory } from '../features/search/searchSlice';

const CategoryFilter = () => {
    const dispatch = useDispatch();
    const selectedCategory = useSelector((state) => state.search.selectedCategory);
    return(
        <section className='category-filter' aria-label='Filter by category'>
            {['All', 'Traditions', 'Ideas', 'Resources', 'Community'].map((category) => (
                <button
                    key={category}
                    type='button'
                    className={selectedCategory === category ? 'selected' : ''}
                    onClick={() => dispatch(setSelectedCategory(category))}
                    aria-pressed={selectedCategory === category}
                >
                    {category}
                </button>
            ))}
        </section>
    )
}

export default CategoryFilter;