export function getDeviceToken(): string {
  if (typeof window === "undefined") return ""; // Guard for SSR

  const STORAGE_KEY = "device_token";
  let token = localStorage.getItem(STORAGE_KEY);

  if (!token) {
    // Generate UUID v4
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      token = crypto.randomUUID();
    } else {
      // Fallback for older browsers
      token = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    }
    localStorage.setItem(STORAGE_KEY, token);
  }

  return token;
}
