import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NavBar } from './NavBar';

const links = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/skills', label: 'Skills' },
];

const renderNav = (path = '/') =>
  render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <NavBar brand="Karanpreet Singh" links={links} />
    </MemoryRouter>,
  );

describe('NavBar', () => {
  test('renders the brand and all links', () => {
    renderNav();
    expect(screen.getByText('Karanpreet Singh')).toBeVisible();
    links.forEach((link) => {
      expect(screen.getByRole('link', { name: link.label })).toBeInTheDocument();
    });
  });

  test('highlights the link for the current page', () => {
    renderNav('/work');
    expect(screen.getByRole('link', { name: 'Work' })).toHaveClass('active');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveClass('active');
  });

  test('toggles the mobile menu', () => {
    renderNav();
    const button = screen.getByLabelText('Toggle menu');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
  });
});
