import httpClient from './httpClient'

export const patientApi = {
  getAll: () => httpClient.get('/patients'),
  getById: (id) => httpClient.get(`/patients/${id}`),
  create: (data) => httpClient.post('/patients', data)
}
