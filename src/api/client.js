import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
});

export function getErrorMessage(error) {
  if (error.response) {
    return `Request failed (${error.response.status} ${error.response.statusText || ''})`.trim();
  }
  if (error.request) {
    return 'Cannot reach the server. Is the API running? (npm run server)';
  }
  return error.message || 'Something went wrong';
}

export default client;
