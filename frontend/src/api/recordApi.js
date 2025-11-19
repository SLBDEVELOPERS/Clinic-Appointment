import httpClient from './httpClient'

export const recordApi = {
  create: (data) => httpClient.post('/records', data),
  getByPatient: (patientId) => httpClient.get(`/records/patient/${patientId}`),
  getByAppointment: (appointmentId) =>
    httpClient.get(`/records/appointment/${appointmentId}`)
}
