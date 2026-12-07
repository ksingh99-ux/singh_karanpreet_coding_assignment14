import { render, screen } from '@testing-library/react';
import { Card } from './Card';

describe('Card link and tech list', () => {
  test('renders the tech list tags', () => {
    render(<Card title="Project" tags={['React', 'Docker']} />);
    expect(screen.getByRole('list', { name: 'Tech list' })).toBeInTheDocument();
    expect(screen.getByText('React')).toBeVisible();
    expect(screen.getByText('Docker')).toBeVisible();
  });

  test('renders a link with the given text', () => {
    render(<Card title="Project" link="https://github.com" linkText="View on GitHub" />);
    expect(screen.getByRole('link', { name: 'View on GitHub' })).toHaveAttribute(
      'href',
      'https://github.com',
    );
  });

  test('does not render a clickable link when disabled', () => {
    render(<Card title="Project" link="https://github.com" disabled />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByText('View project')).toBeInTheDocument();
  });
});
