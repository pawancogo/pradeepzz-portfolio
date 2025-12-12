/**
 * Utility functions for API URL construction
 * Ensures consistent URL formation across all API routes
 */

/**
 * Normalizes the API base URL to ensure it ends with /api/v1
 */
export function normalizeApiUrl(apiUrl: string): string {
  let normalized = apiUrl.trim().replace(/\/+$/, '') // Remove trailing slashes
  if (!normalized.endsWith('/api/v1')) {
    normalized = `${normalized}/api/v1`
  }
  return normalized
}

/**
 * Constructs the full Rails API URL for a portfolio endpoint
 */
export function buildPortfolioApiUrl(
  apiUrl: string,
  portfolioSlug: string,
  endpoint: string
): string {
  const normalized = normalizeApiUrl(apiUrl)
  // Remove leading slash from endpoint if present
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint
  return `${normalized}/portfolios/${portfolioSlug}/${cleanEndpoint}`
}

/**
 * Gets environment variables for Rails API configuration
 * Note: AUTH_TOKEN is server-side only (not prefixed with NEXT_PUBLIC_)
 * This function runs in Next.js API routes (server-side), so it has access to all env vars
 */
export function getRailsApiConfig(): {
  apiUrl: string | undefined
  portfolioSlug: string | undefined
  authToken: string | undefined
} {
  return {
    apiUrl: process.env.NEXT_PUBLIC_API_URL || process.env.REACT_APP_API_URL,
    portfolioSlug: process.env.NEXT_PUBLIC_PORTFOLIO_SLUG,
    authToken: process.env.AUTH_TOKEN || process.env.PORTFOLIO_AUTH_TOKEN,
  }
}

/**
 * Validates that Rails API is configured (including auth token)
 */
export function validateRailsApiConfig(apiUrl?: string, portfolioSlug?: string, authToken?: string): {
  valid: boolean
  error?: {
    status: number
    body: {
      error: string
      details: {
        apiUrl: string
        portfolioSlug: string
        authToken: string
        requiredFormat: string
      }
    }
  }
} {
  if (!apiUrl || !portfolioSlug) {
    return {
      valid: false,
      error: {
        status: 500,
        body: {
          error: 'Rails API not configured. Please set NEXT_PUBLIC_API_URL and NEXT_PUBLIC_PORTFOLIO_SLUG',
          details: {
            apiUrl: apiUrl || 'NOT SET',
            portfolioSlug: portfolioSlug || 'NOT SET',
            authToken: authToken ? 'SET' : 'NOT SET',
            requiredFormat: 'NEXT_PUBLIC_API_URL should be: http://localhost:3000/api/v1 (or http://localhost:3000 - will be auto-normalized)',
          },
        },
      },
    }
  }
  
  // Auth token is required for all API calls
  if (!authToken) {
    return {
      valid: false,
      error: {
        status: 500,
        body: {
          error: 'Authentication token not configured. Please set AUTH_TOKEN or PORTFOLIO_AUTH_TOKEN in environment variables',
          details: {
            apiUrl: apiUrl,
            portfolioSlug: portfolioSlug,
            authToken: 'NOT SET',
            requiredFormat: 'Set AUTH_TOKEN or PORTFOLIO_AUTH_TOKEN in your .env.local file',
          },
        },
      },
    }
  }
  
  return { valid: true }
}

