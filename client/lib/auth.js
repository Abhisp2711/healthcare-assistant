// Returns the saved auth payload from localStorage when available.
export const getStoredAuth = () => {
  if (typeof window === "undefined") {
    return null;
  }

  const auth = window.localStorage.getItem("healthcare-auth");
  return auth ? JSON.parse(auth) : null;
};

// Saves the auth payload for later protected requests.
export const setStoredAuth = (authData) => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem("healthcare-auth", JSON.stringify(authData));
};

// Clears the current logged-in user data from localStorage.
export const clearStoredAuth = () => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem("healthcare-auth");
};

// Returns only the saved JWT token for API requests.
export const getToken = () => {
  const auth = getStoredAuth();
  return auth?.token || "";
};
