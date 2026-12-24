import { AppError, toAppError } from '@/domain/errors';
import { env } from '@/config/env';
import type { Appointment, Clinic, Doctor, MedicalRecord, MedicalRecordFile, Payment, Review } from '@/domain/models';
import type { AppointmentListRequest, AppointmentResponse, AvailableSlotsResponse, AuthSession, BookingConfirmationResponse, CancelAppointmentRequest, ClinicListRequest, ClinicListResponse, CreateBookingRequest, CreateMedicalRecordRequest, CreateReviewRequest, DoctorListRequest, DoctorListResponse, GetSlotsRequest, ListQuery, LoginRequest, MedicalRecordListRequest, MedicalRecordListResponse, PageResponse, PatientProfileResponse, PaymentListRequest, PaymentListResponse, RecordCashPaymentRequest, RescheduleRequest, RescheduleResponse, SpecialtyListResponse, UpdateAppointmentStatusRequest, UploadMedicalFileRequest, VerifyOtpRequest, VerifyPhoneRequest, VerifyPhoneResponse } from '@/domain/dtos';
import type { ServiceBundle } from './contracts';

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const baseUrl = env.apiBaseUrl.replace(/\/$/, '');
  if (!baseUrl) throw new AppError('SERVER_ERROR', 'VITE_API_BASE_URL is required when API adapters are selected');
  try {
    const response = await fetch(`${baseUrl}${path}`, {
      ...init,
      headers: { Accept: 'application/json', ...(init.body ? { 'Content-Type': 'application/json' } : {}), ...init.headers },
    });
    if (!response.ok) {
      const code = response.status === 401 ? 'UNAUTHORIZED' : response.status === 403 ? 'FORBIDDEN' : response.status === 404 ? 'NOT_FOUND' : response.status >= 500 ? 'SERVER_ERROR' : 'VALIDATION_ERROR';
      throw new AppError(code, `API request failed with status ${response.status}`, response.status);
    }
    if (response.status === 204) return undefined as T;
    return await response.json() as T;
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw toAppError(error);
  }
}
const get = <T,>(path: string): Promise<T> => apiRequest<T>(path);
const post = <T,>(path: string, body?: unknown): Promise<T> => apiRequest<T>(path, { method: 'POST', ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
const query = (params?: object): string => {
  if (!params) return '';
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value !== undefined && value !== '') search.set(key, String(value));
  const result = search.toString(); return result ? `?${result}` : '';
};
const idPath = (id: string): string => encodeURIComponent(id);
export const apiServices: ServiceBundle = {
  auth: {
    login: (request: LoginRequest): Promise<AuthSession> => post('/auth/login', request),
    logout: (): Promise<void> => post('/auth/logout'),
    getCurrentSession: (): Promise<AuthSession | null> => get('/auth/session'),
  },
  clinics: {
    getClinics: (params?: ClinicListRequest): Promise<ClinicListResponse> => get(`/clinics${query(params)}`),
    getClinicById: (id: string): Promise<Clinic> => get(`/clinics/${idPath(id)}`),
    searchClinics: (params: ClinicListRequest): Promise<ClinicListResponse> => get(`/clinics/search${query(params)}`),
    getSpecialties: (): Promise<SpecialtyListResponse> => get('/specialties'),
  },
  doctors: {
    getDoctors: (params?: DoctorListRequest): Promise<DoctorListResponse> => get(`/doctors${query(params)}`),
    getDoctorById: (id: string): Promise<Doctor> => get(`/doctors/${idPath(id)}`),
    getDoctorsByClinic: (clinicId: string): Promise<DoctorListResponse> => get(`/clinics/${idPath(clinicId)}/doctors`),
    getDoctorsBySpecialty: (specialtyId: string): Promise<DoctorListResponse> => get(`/specialties/${idPath(specialtyId)}/doctors`),
    getAvailableSlots: (params: GetSlotsRequest): Promise<AvailableSlotsResponse> => get(`/doctors/${idPath(params.doctorId)}/slots${query({ appointmentDate: params.appointmentDate })}`),
  },
  appointments: {
    getAvailableSlots: (params: GetSlotsRequest): Promise<AvailableSlotsResponse> => get(`/doctors/${idPath(params.doctorId)}/slots${query({ appointmentDate: params.appointmentDate })}`),
    createBooking: (request: CreateBookingRequest): Promise<BookingConfirmationResponse> => post('/appointments', request),
    getAppointmentById: (id: string): Promise<AppointmentResponse> => get(`/appointments/${idPath(id)}`),
    getPatientAppointments: (params: AppointmentListRequest): Promise<PageResponse<Appointment>> => get(`/patients/${idPath(params.patientId ?? '')}/appointments${query(params)}`),
    getClinicAppointments: (params: AppointmentListRequest): Promise<PageResponse<Appointment>> => get(`/clinics/${idPath(params.clinicId ?? '')}/appointments${query(params)}`),
    getDoctorAppointments: (params: AppointmentListRequest): Promise<PageResponse<Appointment>> => get(`/doctors/${idPath(params.doctorId ?? '')}/appointments${query(params)}`),
    confirmAppointment: (id: string): Promise<AppointmentResponse> => post(`/appointments/${idPath(id)}/confirm`),
    cancelAppointment: (id: string, request: CancelAppointmentRequest): Promise<AppointmentResponse> => post(`/appointments/${idPath(id)}/cancel`, request),
    updateStatus: (id: string, status: Appointment['status']): Promise<AppointmentResponse> => apiRequest<AppointmentResponse>(`/appointments/${idPath(id)}/status`, { method: 'PATCH', body: JSON.stringify({ status } satisfies UpdateAppointmentStatusRequest), headers: { 'Content-Type': 'application/json' } }),
    requestReschedule: (id: string, request: RescheduleRequest): Promise<RescheduleResponse> => post(`/appointments/${idPath(id)}/reschedule`, request),
    approveReschedule: (id: string): Promise<AppointmentResponse> => post(`/appointments/${idPath(id)}/reschedule/approve`),
    rejectReschedule: (id: string): Promise<AppointmentResponse> => post(`/appointments/${idPath(id)}/reschedule/reject`),
  },
  patients: {
    verifyPhone: (request: VerifyPhoneRequest): Promise<VerifyPhoneResponse> => post('/patients/phone-verification', request),
    verifyOtp: (request: VerifyOtpRequest): Promise<PatientProfileResponse> => post('/patients/phone-verification/verify', request),
    getPatientProfile: (id: string): Promise<PatientProfileResponse> => get(`/patients/${idPath(id)}`),
    getPatientMedicalRecords: (id: string): Promise<MedicalRecordListResponse> => get(`/patients/${idPath(id)}/medical-records`),
  },
  payments: {
    getPayments: (params?: PaymentListRequest): Promise<PaymentListResponse> => get(`/payments${query(params)}`),
    recordCashPayment: (request: RecordCashPaymentRequest): Promise<Payment> => post('/payments/cash', request),
  },
  medicalRecords: {
    getMedicalRecords: (params?: MedicalRecordListRequest): Promise<MedicalRecordListResponse> => get(`/medical-records${query(params)}`),
    createMedicalRecord: (request: CreateMedicalRecordRequest): Promise<MedicalRecord> => post('/medical-records', request),
    uploadMedicalFile: (request: UploadMedicalFileRequest): Promise<MedicalRecordFile> => post(`/medical-records/${idPath(request.medicalRecordId)}/files`, request),
  },
  reviews: {
    createReview: (request: CreateReviewRequest): Promise<Review> => post('/reviews', request),
    getDoctorReviews: (doctorId: string, params?: ListQuery): Promise<PageResponse<Review>> => get(`/doctors/${idPath(doctorId)}/reviews${query(params)}`),
  },
};
