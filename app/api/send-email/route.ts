import { NextRequest, NextResponse } from 'next/server'
import { validateApiAuth } from '@/src/utils/apiAuth'
import { getRailsApiConfig, validateRailsApiConfig, buildPortfolioApiUrl } from '../utils/apiUrl'
import { handleRailsResponse, formatRailsError } from '../utils/railsErrorHandler'

// Configure route segment for Vercel deployment
export const maxDuration = 30; // 30 seconds (Pro plan) or 10 (Hobby plan)
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * Portfolio-specific contact/enquiry email endpoint
 * Proxies to Rails API which sends email using portfolio's configured email
 */
export async function POST(request: NextRequest) {
  // Check authentication
  const authError = await validateApiAuth()
  if (authError) {
    return authError
  }

  try {
    const body = await request.json()
    const { name, email, phone, message, budget, portal, host } = body
    
    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Please fill in all required fields: name, email, and message are required' 
        },
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Please enter a valid email address' 
        },
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
    }
    
    // Get Rails API configuration
    const { apiUrl, portfolioSlug, authToken } = getRailsApiConfig()
    
    // Validate Rails API configuration (including auth token)
    const validation = validateRailsApiConfig(apiUrl, portfolioSlug, authToken)
    if (!validation.valid) {
      return NextResponse.json(
        { 
          success: false, 
          error: validation.error!.body.error,
          details: validation.error!.body.details
        },
        { 
          status: validation.error!.status,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
    }
    
    const headers: HeadersInit = {
            'Content-Type': 'application/json',
    }

    // Add auth token if available (Rails expects X-Auth-Token header)
    if (authToken) {
      headers['X-Auth-Token'] = authToken
    }

    // Construct the full URL using shared utility (portfolio-specific)
    const fullUrl = buildPortfolioApiUrl(apiUrl!, portfolioSlug!, 'contact')
    
    // Log for debugging (only in development)
    if (process.env.NODE_ENV === 'development') {
      console.log(`🔗 Sending portfolio enquiry to Rails API: ${fullUrl}`)
    }

    const response = await fetch(fullUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        name,
        email,
        phone: phone || 'Not provided',
        message,
        budget: budget || 'Not specified',
        portal: portal || 'portfolio',
        host: host || 'unknown',
      }),
    })
    
    // Handle Rails response (parses errors and extracts data)
    const data = await handleRailsResponse(response)

    return NextResponse.json(data, {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        },
    })
  } catch (error: any) {
    console.error('❌ Failed to send enquiry email via Rails API:', error)
    
    // Format Rails error response
    const formattedError = formatRailsError(error)
    const statusCode = error.status || 500

    // For email endpoint, maintain backward compatibility with 'error' field
    return NextResponse.json(
      { 
        success: false, 
        error: formattedError.message,
        message: formattedError.message,
        errors: formattedError.errors || []
      },
      { 
        status: statusCode,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
  }
}
