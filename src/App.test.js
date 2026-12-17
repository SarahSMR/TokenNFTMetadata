// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TokenNFTMetadata title', () => {
    render(<App />);
    const titleElement = screen.getByText(/TokenNFTMetadata/i);
    expect(titleElement).toBeInTheDocument();
});
