/**
 * Service Layer - Error Display Business Logic
 * SOLID: Single Responsibility - Handles error categorization and display
 * Clean Architecture: Service layer
 */

export interface ErrorInfo {
  type: 'notFound' | 'accessDenied' | 'timeout' | 'networkError' | 'unknown';
  title: string;
  troubleshooting: string[];
}

class ErrorDisplayService {
  /**
   * Categorize error and get display information
   */
  getErrorInfo(error: string, sectionName: string = 'section'): ErrorInfo {
    const lowerError = error.toLowerCase();
    
    const isNotFound = lowerError.includes('not found') || lowerError.includes('404');
    const isAccessDenied = lowerError.includes('access denied') || 
                          lowerError.includes('403') || 
                          lowerError.includes('unauthorized');
    const isTimeout = lowerError.includes('timeout');
    const isNetworkError = lowerError.includes('network error') || lowerError.includes('fetch');
    
    if (isNotFound) {
      return {
        type: 'notFound',
        title: 'Section Not Found',
        troubleshooting: [
          `The "${sectionName}" section could not be found`,
          'Check that the section name is correct',
          'Verify your API configuration',
        ],
      };
    }
    
    if (isAccessDenied) {
      return {
        type: 'accessDenied',
        title: 'Unable to Access Data',
        troubleshooting: [
          'Check your authentication token',
          'Verify your API credentials are correct',
          'Ensure the portfolio is active',
        ],
      };
    }
    
    if (isTimeout) {
      return {
        type: 'timeout',
        title: 'Request Taking Too Long',
        troubleshooting: [
          'Check your internet connection',
          'Try refreshing the page',
          'The API might be taking longer to respond - please wait',
        ],
      };
    }
    
    if (isNetworkError) {
      return {
        type: 'networkError',
        title: 'Connection Problem',
        troubleshooting: [
          'Check your internet connection',
          'Verify your API URL is correct',
          'Try refreshing the page',
        ],
      };
    }
    
    return {
      type: 'unknown',
      title: 'Unable to Load Data',
      troubleshooting: [
        'Check your API configuration',
        'Verify your portfolio slug is correct',
        'Try refreshing the page',
      ],
    };
  }
}

export const errorDisplayService = new ErrorDisplayService();
