import httpClient from './httpClient'

export const appointmentApi = {
  getAll: () => httpClient.get('/appointments'),
  getById: (id) => httpClient.get(`/appointments/${id}`),
  create: (patientId, doctorId, data) =>
    httpClient.post(`/appointments`, data, {
      params: { patientId, doctorId }
    }),
  updateStatus: (id, status) =>
    httpClient.put(`/appointments/${id}/status`, null, {
      params: { status }
    })
}
