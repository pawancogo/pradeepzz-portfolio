/**
 * API Authentication Utility
 * DRY: Centralized authentication check for API routes
 * Clean Architecture: Utility layer
 * KISS: Simple wrapper around authentication service
 */

import { authenticationService } from '../services/authenticationService'
import { unauthorizedResponse } from './apiResponse'

/**
 * Validate authentication for API routes
 * Skips authentication if Rails API is not configured (for backward compatibility)
 * @returns NextResponse with error if unauthorized, or null if authenticated
 */
export async function validateApiAuth() {
  // Check if Rails API is configured
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || process.env.REACT_APP_API_URL
  const portfolioSlug = process.env.NEXT_PUBLIC_PORTFOLIO_SLUG
  
  // If Rails API is not configured, allow access (backward compatibility with dummy data)
  if (!apiUrl || !portfolioSlug) {
    return null // Allow access when not using Rails API (no auth required)
  }

  // Only check authentication when using Rails API
  const authResult = await authenticationService.validateAuthentication()

  if (!authResult.isAuthenticated) {
    return unauthorizedResponse(authResult.reason)
  }

  return null
}

