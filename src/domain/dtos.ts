import type { Appointment, AppointmentSlot, AppointmentStatus, Clinic, Doctor, MedicalRecord, MedicalRecordFile, Patient, Payment, Review, Specialty, User } from './models';

export interface ListQuery { search?: string; clinicId?: string; doctorId?: string; specialtyId?: string; patientId?: string; status?: AppointmentStatus; page?: number; pageSize?: number; sortBy?: string; sortDirection?: 'asc' | 'desc' }
export interface PageResponse<T> { items: T[]; total: number; page: number; pageSize: number }
export type ClinicListRequest = ListQuery;
export type DoctorListRequest = ListQuery;
export interface AppointmentListRequest extends ListQuery { fromDate?: string; toDate?: string }
export interface PaymentListRequest extends Omit<ListQuery, 'status'> { status?: import('./models').PaymentStatus }
export type MedicalRecordListRequest = ListQuery;
export interface CreateBookingRequest { clinicId: string; doctorId: string; patientId: string; appointmentDate: string; slotId: string; reason?: string }
export interface CreateBookingResponse { appointment: Appointment; confirmationMessage: string }
export interface GetSlotsRequest { doctorId: string; appointmentDate: string }
export interface CancelAppointmentRequest { reason?: string }
export interface UpdateAppointmentStatusRequest { status: import('./models').AppointmentStatus }
export interface RescheduleRequest { appointmentId: string; newDate: string; newSlotId: string; now?: string }
export interface RescheduleResponse { appointment: Appointment; requiresClinicApproval: boolean; message: string }
export interface VerifyPhoneRequest { phone: string; fullName?: string }
export interface VerifyPhoneResponse { challengeId: string; expiresAt: string }
export interface VerifyOtpRequest { challengeId: string; code: string }
export interface PatientProfileResponse { patient: Patient; person: import('./models').Person }
export interface LoginRequest { username: string; password: string }
export interface AuthSession { user: User; token: string }
export interface RecordCashPaymentRequest { appointmentId: string; amount: number; recordedBy: string }
export interface CreateMedicalRecordRequest { appointmentId: string; patientId: string; doctorId: string; diagnosis: string; prescription: string; notes: string }
export interface UploadMedicalFileRequest { medicalRecordId: string; fileName: string; fileUrl: string; fileType: string; uploadedBy: string }
export interface CreateReviewRequest { appointmentId: string; patientId: string; rating: number; comment: string }
export type AppointmentListResponse = PageResponse<Appointment>;
export type ClinicListResponse = PageResponse<Clinic>;
export type DoctorListResponse = PageResponse<Doctor>;
export type PaymentListResponse = PageResponse<Payment>;
export type MedicalRecordListResponse = PageResponse<MedicalRecord>;
export type ReviewListResponse = PageResponse<Review>;
export interface AvailableSlotsResponse { slots: AppointmentSlot[] }
export type BookingConfirmationResponse = CreateBookingResponse;
export interface MedicalRecordWithFiles extends MedicalRecord { files: MedicalRecordFile[] }
export interface SpecialtyListResponse { items: Specialty[] }
export interface AppointmentResponse { appointment: Appointment }
