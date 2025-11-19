import httpClient from './httpClient'

export const doctorApi = {
  getAll: () => httpClient.get('/doctors'),
  getById: (id) => httpClient.get(`/doctors/${id}`),
  create: (data) => httpClient.post('/doctors', data)
}
