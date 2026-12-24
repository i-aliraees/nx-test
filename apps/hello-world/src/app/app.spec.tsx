import { fireEvent, render, screen } from '@testing-library/react';
import App from './app';

describe('App', () => {
  it('says hello', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Hello World' })).toBeTruthy();
  });

  it('counts clicks on the ui button', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Clicked 0 times' }));
    expect(
      screen.getByRole('button', { name: 'Clicked 1 times' }),
    ).toBeTruthy();
  });
});
