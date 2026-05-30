/**
 * API Configuration Helper
 * Handles switching between local development and production API URLs.
 */

export const getApiBaseUrl = () => {
  const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  const envUrl = import.meta.env.VITE_API_URL;
  
  // Nếu không phải localhost (tức là đang chạy trên server thật)
  // thì LUÔN dùng đường dẫn tương đối để Nginx proxy xử lý
  if (!isLocalhost) {
    return ''; 
  }

  // Nếu là localhost, ưu tiên dùng VITE_API_URL nếu có, không thì mặc định port 3001
  if (envUrl) {
    return envUrl.endsWith('/') ? envUrl.slice(0, -1) : envUrl;
  }
  
  return 'http://localhost:3001';
};

export const API_BASE_URL = getApiBaseUrl();

