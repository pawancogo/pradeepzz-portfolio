/**
 * Authentication Service
 * Validates environment variables (name, email, mobile) against portfolio data via Rails API
 * SOLID: Single Responsibility - Handles authentication validation
 * Clean Architecture: Service layer
 * 
 * Note: Auth token is generated from backend (Rails) and saved in portfolio section.
 * Admin will update the AUTH_TOKEN or PORTFOLIO_AUTH_TOKEN env var accordingly.
 * The token is a JWT that includes portfolio_id, portfolio_slug, and optional expiry.
 */

import { getOptionalEnvVar } from '../utils/envUtils';

interface AuthCredentials {
  name: string;
  email: string;
  mobile: string;
}

interface AuthValidationResult {
  isAuthenticated: boolean;
  reason?: string;
}

class AuthenticationService {
  /**
   * Get authentication credentials from environment variables
   */
  private getAuthCredentials(): AuthCredentials | null {
    // Try both with and without AUTH_ prefix
    const name = getOptionalEnvVar('AUTH_NAME') || getOptionalEnvVar('NAME');
    const email = getOptionalEnvVar('AUTH_EMAIL') || getOptionalEnvVar('EMAIL');
    const mobile = getOptionalEnvVar('AUTH_MOBILE') || getOptionalEnvVar('MOBILE') || getOptionalEnvVar('MOBILE_NO') || getOptionalEnvVar('MOB_NO');

    if (!name || !email || !mobile) {
      return null;
    }

    return {
      name: name.trim().toLowerCase(),
      email: email.trim().toLowerCase(),
      mobile: this.normalizeMobile(mobile.trim()),
    };
  }

  /**
   * Normalize mobile number (remove spaces, dashes, etc.)
   */
  private normalizeMobile(mobile: string): string {
    return mobile.replace(/[\s\-\(\)\+]/g, '').toLowerCase();
  }


  /**
   * Validate credentials against portfolio data via Rails API
   */
  async validateAuthentication(): Promise<AuthValidationResult> {
    const credentials = this.getAuthCredentials();

    // Missing credentials should block access
    if (!credentials) {
      return {
        isAuthenticated: false,
        reason: 'Missing authentication credentials (AUTH_NAME, AUTH_EMAIL, AUTH_MOBILE)',
      };
    }

    // Check if Rails API is configured
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || process.env.REACT_APP_API_URL;
    const portfolioSlug = process.env.NEXT_PUBLIC_PORTFOLIO_SLUG;
    if (!apiUrl || !portfolioSlug) {
      // If no API configured, allow access (for development/dummy data)
      // This maintains backward compatibility
      return { isAuthenticated: true };
    }

    try {
      // Call Next.js API route which proxies to Rails API with auth token
      const response = await fetch('/api/auth/validate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: credentials.name,
          email: credentials.email,
          mobile: credentials.mobile,
        }),
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error(`Authentication API returned ${response.status}`);
      }

      const data = await response.json();
      
      if (data.isAuthenticated) {
        return { isAuthenticated: true };
      }

      return {
        isAuthenticated: false,
        reason: data.message || 'Authentication credentials do not match portfolio data',
      };
    } catch (error) {
      console.error('❌ Authentication validation error:', error);
      // On error, deny access for security
      return {
        isAuthenticated: false,
        reason: 'Failed to validate authentication',
      };
    }
  }


  /**
   * Check if authentication is required (i.e., if any auth env vars are set)
   */
  isAuthenticationRequired(): boolean {
    const credentials = this.getAuthCredentials();
    return credentials !== null;
  }
}

export const authenticationService = new AuthenticationService();

