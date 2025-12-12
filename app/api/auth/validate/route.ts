import { NextRequest, NextResponse } from 'next/server'
import { getRailsApiConfig, validateRailsApiConfig, buildPortfolioApiUrl } from '../utils/apiUrl'
import { handleRailsResponse, formatRailsError } from '../utils/railsErrorHandler'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const revalidate = 0

/**
 * Proxy route: Frontend -> Next.js API -> Rails API
 * Validates authentication credentials against portfolio data
 * Adds auth token from environment variable to requests
 */
export async function POST(request: NextRequest) {
  const { apiUrl, portfolioSlug, authToken } = getRailsApiConfig()

  // Validate configuration (including auth token)
  const validation = validateRailsApiConfig(apiUrl, portfolioSlug, authToken)
  if (!validation.valid) {
    return NextResponse.json(
      {
        isAuthenticated: false,
        message: validation.error!.body.error,
        details: validation.error!.body.details,
      },
      {
        status: validation.error!.status,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      },
    )
  }

  try {
    const body = await request.json()
    const { name, email, mobile } = body

    if (!name || !email || !mobile) {
      return NextResponse.json(
        { 
          isAuthenticated: false,
          message: 'Missing required credentials (name, email, mobile)' 
        },
        {
          status: 400,
          headers: {
            'Cache-Control': 'no-store, max-age=0',
          },
        },
      )
    }

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    }

    // Add auth token if available (Rails expects X-Auth-Token header)
    if (authToken) {
      headers['X-Auth-Token'] = authToken
    }

    // Construct the full URL using shared utility
    const fullUrl = buildPortfolioApiUrl(apiUrl!, portfolioSlug!, 'auth/validate')
    
    // Log for debugging (only in development)
    if (process.env.NODE_ENV === 'development') {
      console.log(`🔗 Calling Rails API: ${fullUrl}`)
    }

    const response = await fetch(fullUrl, {
      method: 'POST',
      cache: 'no-store',
      headers,
      body: JSON.stringify({
        name,
        email,
        mobile,
      }),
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
    console.error('❌ Failed to validate authentication via Rails API:', error)
    
    // Format Rails error response - auth validation expects isAuthenticated: false
    const formattedError = formatRailsError(error)
    const statusCode = error.status || 500

    return NextResponse.json(
      { 
        isAuthenticated: false,
        message: formattedError.message,
        errors: formattedError.errors || []
      },
      {
        status: statusCode,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      },
    )
  }
}

