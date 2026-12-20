import { useEffect, useRef, useState } from 'react';

const PostCard = ({ post }) => {
    const [isOpen, setIsOpen] = useState(false);
    const closeButtonRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return undefined;
        closeButtonRef.current?.focus();
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') setIsOpen(false);
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    return(
        <>
        <article className='post-card'>
            <div className={`post-art post-art-${post.accent}`} aria-hidden='true'>
                <span className='post-art-mark'>S</span>
            </div>
            <div className='post-content'>
                <div className='post-meta'>
                    <span className='post-category'>{post.category}</span>
                    <span>Posted by u/{post.author} · {post.timeAgo}</span>
                </div>
                <h3>
                    <button className='post-title-button' type='button' onClick={() => setIsOpen(true)}>
                        {post.title}
                    </button>
                </h3>
                <p>{post.selftext}</p>
                <div className='post-actions'>
                    <span aria-label={`${post.score} upvotes`}>▲ {post.score}</span>
                    <span aria-label={`${post.comments} comments`}>◯ {post.comments} comments</span>
                    <button type='button' aria-label={`Share ${post.title}`} onClick={() => setIsOpen(true)}>View details</button>
                </div>
            </div>
        </article>
        {isOpen && (
            <div className='modal-backdrop' role='presentation' onMouseDown={(event) => {
                if (event.target === event.currentTarget) setIsOpen(false);
            }}>
                <section className='post-modal' role='dialog' aria-modal='true' aria-labelledby={`post-title-${post.id}`}>
                    <button
                        ref={closeButtonRef}
                        className='modal-close'
                        type='button'
                        aria-label='Close discussion'
                        onClick={() => setIsOpen(false)}
                    >
                        ×
                    </button>
                    <span className='post-category'>{post.category}</span>
                    <h2 id={`post-title-${post.id}`}>{post.title}</h2>
                    <p className='modal-meta'>Posted by u/{post.author} · {post.timeAgo}</p>
                    <p className='modal-description'>{post.selftext}</p>
                    <div className='modal-actions'>
                        <span>▲ {post.score} upvotes</span>
                        <span>◯ {post.comments} comments</span>
                    </div>
                </section>
            </div>
        )}
        </>
    )
}

export default PostCard;