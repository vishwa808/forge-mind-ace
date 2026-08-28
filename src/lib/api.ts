/**
 * API utility for making requests with retry logic and network error handling.
 * 
 * Provides:
 * - Automatic retry with exponential backoff for transient failures
 * - Network error detection and user-friendly messages
 * - Offline detection
 * - Request timeout handling
 */

export interface ApiRequestOptions extends RequestInit {
  /** Maximum number of retry attempts (default: 2) */
  maxRetries?: number;
  /** Initial delay between retries in ms (default: 500) */
  retryDelay?: number;
  /** Request timeout in ms (default: 15000) */
  timeout?: number;
  /** Whether to retry on network errors (default: true) */
  retryOnNetworkError?: boolean;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
    public isNetworkError: boolean = false,
    public isTimeout: boolean = false
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Determines if an error is a network/connectivity error that should be retried
 */
function isNetworkError(error: any): boolean {
  if (error instanceof TypeError) {
    // Fetch network errors typically come as TypeError
    return error.message.includes("fetch") || error.message.includes("network");
  }
  return false;
}

/**
 * Determines if we should retry the request
 */
function shouldRetry(
  error: any,
  attempt: number,
  maxRetries: number,
  retryOnNetworkError: boolean
): boolean {
  if (attempt >= maxRetries) return false;

  if (error instanceof ApiError) {
    // Retry on network errors or 5xx server errors
    if (error.isNetworkError || error.isTimeout) return retryOnNetworkError;
    if (error.status && error.status >= 500) return retryOnNetworkError;
    // Don't retry on client errors (4xx)
    return false;
  }

  return false;
}

/**
 * Sleep for a specified duration
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Check if the browser is currently offline
 */
export function isOffline(): boolean {
  return typeof navigator !== "undefined" && !navigator.onLine;
}

/**
 * Make an API request with automatic retry and error handling
 */
export async function apiRequest<T = any>(
  url: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const {
    maxRetries = 2,
    retryDelay = 500,
    timeout = 15000,
    retryOnNetworkError = true,
    ...fetchOptions
  } = options;

  // Check if offline before attempting
  if (isOffline()) {
    throw new ApiError(
      "You appear to be offline. Please check your connection and try again.",
      undefined,
      true
    );
  }

  let lastError: any;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      // Create AbortController for timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);

      const response = await fetch(url, {
        ...fetchOptions,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      // Parse response
      let data: any;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        // Server returned an error status
        const message = data?.message || data?.error || `Request failed with status ${response.status}`;
        throw new ApiError(message, response.status);
      }

      return data as T;
    } catch (error: any) {
      lastError = error;

      // Handle abort/timeout
      if (error.name === "AbortError") {
        lastError = new ApiError(
          "Request timed out. Please try again.",
          undefined,
          false,
          true
        );
      } else if (isNetworkError(error)) {
        lastError = new ApiError(
          "Network error. Please check your connection and try again.",
          undefined,
          true
        );
      } else if (error instanceof ApiError) {
        // Already an ApiError, use as-is
        lastError = error;
      } else {
        // Unknown error
        lastError = new ApiError(
          "An unexpected error occurred. Please try again.",
          undefined,
          false
        );
      }

      // Check if we should retry
      if (shouldRetry(lastError, attempt, maxRetries, retryOnNetworkError)) {
        // Exponential backoff: 500ms, 1000ms, 2000ms...
        const delay = retryDelay * Math.pow(2, attempt);
        await sleep(delay);
        continue;
      }

      // No more retries, throw the error
      throw lastError;
    }
  }

  // Should never reach here, but throw last error as fallback
  throw lastError;
}

/**
 * Convenience function for POST requests
 */
export async function apiPost<T = any>(
  url: string,
  body: any,
  options: Omit<ApiRequestOptions, "method" | "body"> = {}
): Promise<T> {
  return apiRequest<T>(url, {
    ...options,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    body: JSON.stringify(body),
  });
}

/**
 * Convenience function for GET requests
 */
export async function apiGet<T = any>(
  url: string,
  options: Omit<ApiRequestOptions, "method"> = {}
): Promise<T> {
  return apiRequest<T>(url, {
    ...options,
    method: "GET",
  });
}
