import { NextResponse } from 'next/server'
import { getRailsApiConfig, validateRailsApiConfig, buildPortfolioApiUrl } from '../utils/apiUrl'
import { handleRailsResponse, formatRailsError } from '../utils/railsErrorHandler'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const revalidate = 0

/**
 * Proxy route: Frontend -> Next.js API -> Rails API
 * Returns skills data
 */
export async function GET() {
  const { apiUrl, portfolioSlug, authToken } = getRailsApiConfig()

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

    // Always add auth token if available
    if (authToken) {
      headers['X-Auth-Token'] = authToken
      if (process.env.NODE_ENV === 'development') {
        console.log(`🔑 Auth token found: ${authToken.substring(0, 10)}...`)
      }
    } else {
      if (process.env.NODE_ENV === 'development') {
        console.warn('⚠️ No auth token found in environment variables')
      }
    }

    const fullUrl = buildPortfolioApiUrl(apiUrl!, portfolioSlug!, 'skills')
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`🔗 Calling Rails API: ${fullUrl}`)
      console.log(`📤 Headers:`, Object.keys(headers))
    }

    const response = await fetch(fullUrl, {
      cache: 'no-store',
      headers,
    })

    const data = await handleRailsResponse(response)

    return NextResponse.json(data, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    })
  } catch (error: any) {
    console.error('❌ Failed to fetch skills data from Rails API:', error)
    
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

