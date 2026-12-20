import axios from 'axios';

const client = axios.create({
  baseURL: 'http://localhost:3001',
});

export function getErrorMessage(error) {
  if (error.response) {
    return `Request failed with status ${error.response.status}`;
  }
  return 'Cannot reach the server. Is json-server running?';
}

export default client;
