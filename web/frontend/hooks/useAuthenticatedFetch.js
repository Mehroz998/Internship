import { useAppBridge } from "@shopify/app-bridge-react";

/**
 * A hook that returns an authenticated fetch function.
 * The authenticated fetch function will automatically add the Authorization header to the request.
 * It uses the 'shopify' global object from App Bridge v4.
 *
 * @returns {Function}
 */
export function useAuthenticatedFetch() {
  const app = useAppBridge();

  return async (uri, options = {}) => {
    const headers = { ...options.headers };

    // Get the session token from the window.shopify object (App Bridge v4)
    if (!headers.Authorization) {
      try {
        const token = await window.shopify.id.getSessionToken();
        headers.Authorization = `Bearer ${token}`;
      } catch (e) {
        console.warn("Failed to get session token", e);
      }
    }

    const response = await fetch(uri, {
      ...options,
      headers,
    });

    checkHeadersForReauthorization(response.headers, app);
    return response;
  };
}

function checkHeadersForReauthorization(headers, app) {
  if (headers.get("X-Shopify-API-Request-Failure-Reauthorize") === "1") {
    const authUrlHeader =
      headers.get("X-Shopify-API-Request-Failure-Reauthorize-Url") ||
      `/api/auth`;

    const redirectUrl = authUrlHeader.startsWith("/")
      ? `https://${window.location.host}${authUrlHeader}`
      : authUrlHeader;

    // In App Bridge v4, use open to redirect
    // or assume window.shopify is available for navigation
    // But basic window.open might be intercepted correctly if using Link component
    // However, for top-level redirect:
    if (window.shopify && window.shopify.navigation) {
      // Not a standard API for simple redirect maybe?
      // window.open is patched by App Bridge?
      // Let's use the simplest approach compatible with the script.
      window.open(redirectUrl, "_self");
    } else {
      window.location.href = redirectUrl;
    }
  }
}
