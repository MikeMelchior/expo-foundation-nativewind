/**
 * Centralized API client.
 *
 * This module is intentionally React-agnostic.
 * Auth tokens are injected via a registered getter to avoid
 * importing hooks or context into the networking layer.
 */

let authTokenGetter: (() => Promise<string | null>) | null = null;

/**
 * Registers a function that returns the current auth token.
 * Called once from a React-controlled layer (/shell/AppShell).
 */
export function registerAuthTokenGetter(getter: () => Promise<string | null>) {
    authTokenGetter = getter;
}

const API_BASE_URL = "https://example.com/api"; // placeholder

type RequestOptions = {
    method?: "GET" | "POST" | "PUT" | "DELETE";
    body?: unknown;
    headers?: Record<string, string>;
    requiresAuth?: boolean;
}

export async function apiRequest<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const {
        method = "GET",
        body, 
        headers = {},
        requiresAuth = false,
    } = options;

    let authHeaders = {};

    if (requiresAuth && authTokenGetter) {
        const token = await authTokenGetter();
        if (token) {
            authHeaders = {
                Authorization: `Bearer ${token}`
            };
        };
    }

    const response = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            method,
            headers: {
                "Content-Type": "application/json",
                ...authHeaders,
                ...headers,
            },
            body: body ? JSON.stringify(body) : undefined,
        }
    );

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
            `API error (${response.status}): ${errorText || response.statusText}`
        )
    }

    return response.json() as Promise<T>;
}
