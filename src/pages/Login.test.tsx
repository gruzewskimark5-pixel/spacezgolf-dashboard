import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import Login from './Login';

describe('Login Component', () => {
  const renderLogin = () => {
    return render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );
  };

  it('should render the login form by default', () => {
    renderLogin();

    // Check header text
    expect(screen.getByText('Welcome Back')).toBeInTheDocument();
    expect(screen.getByText('Continue your learning path')).toBeInTheDocument();

    // Check for Email and Password inputs
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument();

    // Check for "Sign In" button
    const signInButton = screen.getByRole('button', { name: /Sign In/i });
    expect(signInButton).toBeInTheDocument();

    // Check for "Sign Up" toggle link
    const signUpLink = screen.getByText("Sign Up");
    expect(signUpLink).toBeInTheDocument();

    // Ensure "Full Name" input is NOT present initially
    expect(screen.queryByPlaceholderText('Your name')).not.toBeInTheDocument();
  });

  it('should switch to sign up mode when "Sign Up" is clicked', () => {
    renderLogin();

    // Click the "Sign Up" link
    const signUpLink = screen.getByText("Sign Up");
    fireEvent.click(signUpLink);

    // Check header text
    expect(screen.getByText('Create Your Account')).toBeInTheDocument();
    expect(screen.getByText('Start your mastery journey')).toBeInTheDocument();

    // Check for Full Name input
    expect(screen.getByPlaceholderText('Your name')).toBeInTheDocument();

    // Check for "Create Account" button
    const createAccountButton = screen.getByRole('button', { name: /Create Account/i });
    expect(createAccountButton).toBeInTheDocument();

    // Check for "Sign In" toggle link
    const signInLink = screen.getByText("Sign In");
    expect(signInLink).toBeInTheDocument();
  });

  it('should switch back to login mode when "Sign In" is clicked', () => {
    renderLogin();

    // Click the "Sign Up" link first
    const signUpLink = screen.getByText("Sign Up");
    fireEvent.click(signUpLink);

    // Verify we are in sign up mode
    expect(screen.getByText('Create Your Account')).toBeInTheDocument();

    // Click the "Sign In" link (toggle button)
    const toggleButton = screen.getByRole('button', { name: 'Sign In' });
    fireEvent.click(toggleButton);

    // Check header text
    expect(screen.getByText('Welcome Back')).toBeInTheDocument();

    // Ensure "Full Name" input is gone
    expect(screen.queryByPlaceholderText('Your name')).not.toBeInTheDocument();
  });
});
