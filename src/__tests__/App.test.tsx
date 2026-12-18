import { render, screen } from '@testing-library/react';
import App from '../App';
import '@testing-library/jest-dom/extend-expect';

describe('App Component', () => {
  test('renders title', () => {
    render(<App />);
    const linkElement = screen.getByText(/Telentir Voice Observability Dashboard/i);
    expect(linkElement).toBeInTheDocument();
  });
});