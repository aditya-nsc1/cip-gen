import React from 'react';
import { render, screen } from '@testing-library/react';
import CreateCIP from '../../src/pages/CreateCIP';
import '@testing-library/jest-dom/extend-expect';

describe('CreateCIP Component', () => {
    test('renders CreateCIP page', () => {
        render(<CreateCIP />);
        const headingElement = screen.getByText(/Create Change Implementation Plan/i);
        expect(headingElement).toBeInTheDocument();
    });

    test('has a submit button', () => {
        render(<CreateCIP />);
        const buttonElement = screen.getByRole('button', { name: /Submit/i });
        expect(buttonElement).toBeInTheDocument();
    });

    // Add more tests as needed for functionality
});