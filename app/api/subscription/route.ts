import { NextResponse } from 'next/server'
import { getRailsApiConfig, validateRailsApiConfig, buildPortfolioApiUrl } from '../utils/apiUrl'
import { handleRailsResponse, formatRailsError } from '../utils/railsErrorHandler'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const revalidate = 0

/**
 * Proxy route: Frontend -> Next.js API -> Rails API
 * Fetches subscription status from Rails backend
 * Adds auth token from environment variable to requests
 */
export async function GET() {
  const { apiUrl, portfolioSlug, authToken } = getRailsApiConfig()

  // Validate configuration
  const validation = validateRailsApiConfig(apiUrl, portfolioSlug, authToken)
  if (!validation.valid) {
    return NextResponse.json(validation.error!.body, {
      status: validation.error!.status,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    })
  }

  try {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    }

    // Add auth token if available (Rails expects X-Auth-Token header)
    if (authToken) {
      headers['X-Auth-Token'] = authToken
    }

    // Construct the full URL using shared utility
    const fullUrl = buildPortfolioApiUrl(apiUrl!, portfolioSlug!, 'subscription')
    
    // Log for debugging (only in development)
    if (process.env.NODE_ENV === 'development') {
      console.log(`🔗 Calling Rails API: ${fullUrl}`)
    }

    const response = await fetch(fullUrl, {
      cache: 'no-store',
      headers,
    })

    // Handle Rails response (parses errors and extracts data)
    const data = await handleRailsResponse(response)

    return NextResponse.json(data, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    })
  } catch (error: any) {
    console.error('❌ Failed to fetch subscription status from Rails API:', error)
    
    // Format Rails error response
    const formattedError = formatRailsError(error)
    const statusCode = error.status || 500

    return NextResponse.json(
      formattedError,
      {
        status: statusCode,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      },
    )
  }
}

