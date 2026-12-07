import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const renderAt = (path: string) =>
  render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>,
  );

describe('Portfolio App', () => {
  test('shows all navigation links', () => {
    renderAt('/');
    ['Home', 'Work', 'Skills', 'Resources', 'Developer Setup'].forEach((label) => {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    });
  });

  test('home page shows basic information', () => {
    renderAt('/');
    expect(
      screen.getByRole('heading', { name: 'Basic Information' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Full Stack Web Development')).toBeInTheDocument();
  });

  test('navigates to the work page from the nav bar', () => {
    renderAt('/');
    fireEvent.click(screen.getByRole('link', { name: 'Work' }));
    expect(screen.getByRole('heading', { name: 'My Work' })).toBeInTheDocument();
  });

  test('work page filters projects by technology', () => {
    renderAt('/work');
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'Flask' } });
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(1);
    expect(screen.getByText('Flask and Dash Interactive APIs')).toBeInTheDocument();
  });

  test('skills page filters by category', () => {
    renderAt('/skills');
    expect(screen.getByText('14 skills shown')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'Languages' }));
    expect(screen.getByText('7 skills shown')).toBeInTheDocument();
  });

  test('resources and setup pages render', () => {
    renderAt('/resources');
    expect(
      screen.getByRole('heading', { name: 'Resources', level: 1 }),
    ).toBeInTheDocument();
  });

  test('developer setup page shows all three sections', () => {
    renderAt('/setup');
    expect(screen.getByRole('heading', { name: 'VS Code Setup' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Terminal Setup' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Preferred Editor Font' }),
    ).toBeInTheDocument();
  });

  test('shows a 404 page for unknown routes', () => {
    renderAt('/does-not-exist');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
