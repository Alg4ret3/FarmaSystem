const CACHE_PREFIX = 'chat_cache_';
const CACHE_DURATION = 5 * 60 * 1000;

export const getCachedResponse = (prompt) => {
  try {
    const key = CACHE_PREFIX + btoa(prompt.toLowerCase().trim());
    const cached = localStorage.getItem(key);
    if (!cached) return null;
    
    const { response, timestamp } = JSON.parse(cached);
    if (Date.now() - timestamp > CACHE_DURATION) {
      localStorage.removeItem(key);
      return null;
    }
    
    return response;
  } catch {
    return null;
  }
};

export const setCachedResponse = (prompt, response) => {
  try {
    const key = CACHE_PREFIX + btoa(prompt.toLowerCase().trim());
    localStorage.setItem(key, JSON.stringify({
      response,
      timestamp: Date.now()
    }));
  } catch {
    // Ignore storage errors
  }
};