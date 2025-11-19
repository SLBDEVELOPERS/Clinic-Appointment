import httpClient from './httpClient'

export const authApi = {
  register: (data) => httpClient.post('/auth/register', data),
  login: (data) => httpClient.post('/auth/login', data)
}
