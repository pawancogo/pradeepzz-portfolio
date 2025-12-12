import { NextResponse } from 'next/server'
import { getRailsApiConfig, validateRailsApiConfig, buildPortfolioApiUrl } from '../utils/apiUrl'
import { handleRailsResponse, formatRailsError } from '../utils/railsErrorHandler'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const revalidate = 0

/**
 * Proxy route: Frontend -> Next.js API -> Rails API
 * Returns profile data as {profile: {name, email, phone, etc}}
 * Optimized endpoint: Only ~1-2KB of data
 */
export async function GET() {
  const { apiUrl, portfolioSlug, authToken } = getRailsApiConfig()

  // Debug logging to see what we're getting
  console.log('🔍 Profile API - Config check:')
  console.log(`  apiUrl: ${apiUrl ? 'SET' : 'NOT SET'}`)
  console.log(`  portfolioSlug: ${portfolioSlug ? 'SET' : 'NOT SET'}`)
  console.log(`  authToken: ${authToken ? `SET (${authToken.substring(0, 10)}...)` : 'NOT SET'}`)
  
  // Decode token to show what portfolio it's for
  if (authToken) {
    try {
      const tokenParts = authToken.split('.')
      if (tokenParts.length === 3) {
        const payload = JSON.parse(Buffer.from(tokenParts[1], 'base64').toString())
        console.log(`  🔑 Token Details:`)
        console.log(`    Portfolio ID from token: ${payload.portfolio_id}`)
        console.log(`    Portfolio Slug from token: ${payload.portfolio_slug}`)
        console.log(`    Token length: ${authToken.length} characters`)
        console.log(`    Token first 50 chars: ${authToken.substring(0, 50)}...`)
        console.log(`    Expected Portfolio Slug: ${portfolioSlug}`)
        console.log(`    Match: ${payload.portfolio_slug === portfolioSlug ? '✅ YES' : '❌ NO - MISMATCH!'}`)
      }
    } catch (e) {
      console.log(`  ⚠️ Could not decode token: ${e}`)
    }
  }

  // Validate configuration (including auth token)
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
      console.log(`✅ Auth token added to headers: ${authToken.substring(0, 10)}...`)
    } else {
      console.warn('⚠️ No auth token available to add to headers')
    }

    // Construct the full URL using shared utility
    const fullUrl = buildPortfolioApiUrl(apiUrl!, portfolioSlug!, 'profile')
    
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
    console.error('❌ Failed to fetch profile data from Rails API:', error)
    
    // Format Rails error response
    const formattedError = formatRailsError(error)
    const statusCode = error.status || 500

    // Add helpful message for common issues
    if (formattedError.message.includes('action') && formattedError.message.includes('not found')) {
      formattedError.message = 'Rails server needs restart to load new routes. Please restart Rails server.'
      formattedError.details = {
        fix: 'Stop Rails server (Ctrl+C) and restart: cd portfolio-backend && rails server',
        error: formattedError.message
      }
    }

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

