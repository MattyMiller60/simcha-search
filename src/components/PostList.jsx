import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../features/posts/postsSlice';
import { setSearchTerm, setSubmittedSearch, setSelectedCategory } from '../features/search/searchSlice';
import PostCard from './PostCard';

const PostList = () => {
    const dispatch = useDispatch();
    const { posts, status, error } = useSelector((state) => state.posts);
    const { selectedCategory, submittedSearch } = useSelector((state) => state.search);
    useEffect(() => {
    if (status === 'idle') {
        dispatch(fetchPosts());
    }
}, [status, dispatch]);
if (status === 'loading') {
    return <p>Loading wedding inspiration...</p>;
}
if (status === 'failed') {
    return <p>Sorry, we couldn't load the posts: {error}</p>;
}
    const normalizedSearch = submittedSearch.toLowerCase();
    const filteredPosts = posts.filter((post) => {
        const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
        const matchesSearch = !normalizedSearch ||
            `${post.title} ${post.selftext} ${post.category} ${post.author}`.toLowerCase().includes(normalizedSearch);
        return matchesCategory && matchesSearch;
    });

    return (
    <section className='post-list' aria-label='Wedding discussions'>
        <div className='section-heading'>
            <div>
                <span className='eyebrow'>Community stories</span>
                <h2>{submittedSearch ? `Results for "${submittedSearch}"` : 'Wedding Inspiration'}</h2>
            </div>
            <span className='result-count'>{filteredPosts.length} discussions</span>
        </div>
        {filteredPosts.length === 0 ? (
            <div className='empty-state'>
                <h3>No discussions found</h3>
                <p>Try a different search or explore another category.</p>
                <button type='button' onClick={() => {
                    dispatch(setSearchTerm(''));
                    dispatch(setSubmittedSearch(''));
                    dispatch(setSelectedCategory('All'));
                }}>Clear search and filters</button>
            </div>
        ) : filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
        ))}
    </section>
)
}

export default PostList;