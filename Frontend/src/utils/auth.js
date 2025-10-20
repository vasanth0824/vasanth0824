export const isAuthenticated = () => {
  const token = localStorage.getItem("userInfo");
  if (!token || typeof token !== "string") return false;

  // If it's a JWT, attempt to check expiration. Otherwise, fall back to presence.
  const parts = token.split(".");
  if (parts.length === 3) {
    try {
      const payloadSegment = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const payloadJson = JSON.parse(atob(payloadSegment));
      if (payloadJson?.exp && Date.now() >= payloadJson.exp * 1000) {
        return false; // Token expired
      }
      return true; // Valid (or no exp claim)
    } catch (_e) {
      // Ignore decode errors and fall back to presence-based check
    }
  }

  // Non-JWT tokens: treat non-empty value as authenticated
  return true;
};
