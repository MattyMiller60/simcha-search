import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PostCard from './PostCard';

const post = {
  id: 99,
  title: 'Test wedding idea',
  category: 'Ideas',
  selftext: 'A detailed local wedding story.',
  author: 'test_user',
  score: 12,
  comments: 4,
  timeAgo: '1h',
  accent: 'sage',
};

describe('PostCard', () => {
  it('renders post summary data', () => {
    render(<PostCard post={post} />);

    expect(screen.getByRole('heading', { name: 'Test wedding idea' })).toBeInTheDocument();
    expect(screen.getByText('A detailed local wedding story.')).toBeInTheDocument();
  });

  it('opens and closes the detail dialog', () => {
    render(<PostCard post={post} />);

    fireEvent.click(screen.getByRole('button', { name: 'Test wedding idea' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Close discussion' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
