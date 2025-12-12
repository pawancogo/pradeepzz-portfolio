/**
 * Utility functions for handling Rails API error responses
 * Rails returns errors in format: { success: false, message: "...", errors: [...] }
 */

export interface RailsErrorResponse {
  success: false
  message: string
  errors?: string[]
  [key: string]: any // Allow additional fields like expires_at, starts_at, etc.
}

export interface RailsSuccessResponse<T = any> {
  success: true
  message?: string
  data: T
}

/**
 * Parse Rails API response and handle errors
 * Returns the parsed response or throws an error
 */
export async function handleRailsResponse<T = any>(
  response: Response
): Promise<T> {
  let responseData: any

  try {
    responseData = await response.json()
  } catch (error) {
    // If response is not JSON (e.g., HTML error page), try to extract error message
    const text = await response.text().catch(() => 'Unknown error')
    
    // Try to extract error message from HTML
    let errorMessage = `Rails API returned ${response.status}`
    if (text.includes('action') && text.includes('could not be found')) {
      const actionMatch = text.match(/action ['"]([^'"]+)['"] could not be found/)
      if (actionMatch) {
        errorMessage = `Rails action '${actionMatch[1]}' not found. Rails server may need restart.`
      } else {
        errorMessage = 'Rails action not found. Rails server may need restart.'
      }
    } else if (text.includes('Portfolio') && text.includes('not found')) {
      errorMessage = 'Portfolio not found. Please check portfolio slug and status.'
    } else if (text.length < 500) {
      // If text is short, use it as message
      errorMessage = text
    }
    
    throw {
      success: false,
      message: errorMessage,
      status: response.status,
    }
  }

  // If Rails returned an error response
  if (!response.ok || responseData.success === false) {
    const error: RailsErrorResponse & { status: number } = {
      success: false,
      message: responseData.message || `Rails API returned ${response.status}`,
      errors: responseData.errors || [],
      status: response.status,
      ...responseData, // Include any additional fields (expires_at, starts_at, etc.)
    }
    throw error
  }

  // Handle success response - Rails wraps data in { success: true, data: {...} }
  if (responseData.success === true && responseData.data !== undefined) {
    return responseData.data as T
  }

  // If response doesn't have success flag, assume it's the data directly
  return responseData as T
}

/**
 * Format Rails error for Next.js response
 */
export function formatRailsError(error: any): {
  success: false
  message: string
  errors?: string[]
  [key: string]: any
} {
  // If it's already a Rails error response, return it
  if (error && typeof error === 'object' && error.success === false) {
    return error
  }

  // If it's an Error object, extract message
  if (error instanceof Error) {
    return {
      success: false,
      message: error.message,
      errors: [],
    }
  }

  // Default error
  return {
    success: false,
    message: typeof error === 'string' ? error : 'An unexpected error occurred',
    errors: [],
  }
}

