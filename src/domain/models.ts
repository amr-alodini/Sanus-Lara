export type Id = string;
export type UserRole = 'doctor' | 'employee';
export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
export type PaymentStatus = 'unpaid' | 'paid';
export type PaymentMethod = 'cash';
export type RescheduleWorkflowStatus = 'not_requested' | 'pending_approval' | 'approved' | 'rejected';

export interface Clinic {
  id: Id;
  name: string;
  description: string;
  address: string;
  phone: string;
  logo?: string;
  coverImage?: string;
  isActive: boolean;
  specialtyIds: Id[];
  createdAt: string;
}
export interface Specialty { id: Id; name: string; description: string; image?: string }
export interface Person { id: Id; fullName: string; phone: string; email?: string }
export interface Patient { id: Id; personId: Id; createdAt: string }
export interface User { id: Id; username: string; displayName: string; role: UserRole; clinicId: Id; isActive: boolean }
export interface Doctor {
  id: Id; userId: Id; clinicId: Id; specialtyId: Id; fullName: string; bio: string;
  profileImage?: string; consultationFee: number; currency: string; isActive: boolean;
}
export interface DoctorSchedule {
  id: Id; doctorId: Id; dayOfWeek: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  startTime: string; endTime: string; slotDurationMinutes: number; isAvailable: boolean;
}
export interface Appointment {
  id: Id; patientId: Id; clinicId: Id; doctorId: Id; appointmentDate: string; startTime: string;
  status: AppointmentStatus; reason?: string; rescheduleCount: number; createdAt: string; updatedAt: string;
  rescheduleRequest?: RescheduleRequestState;
}
export interface RescheduleRequestState {
  status: RescheduleWorkflowStatus; requestedDate?: string; requestedStartTime?: string;
  requestedAt?: string; requiresClinicApproval: boolean;
}
export interface Payment {
  id: Id; appointmentId: Id; amount: number; status: PaymentStatus; method: PaymentMethod;
  paidAt?: string; recordedBy: Id;
}
export interface MedicalRecord {
  id: Id; appointmentId: Id; patientId: Id; doctorId: Id; diagnosis: string; prescription: string;
  notes: string; createdAt: string; updatedAt: string;
}
export interface MedicalRecordFile {
  id: Id; medicalRecordId: Id; fileName: string; fileUrl: string; fileType: string;
  uploadedBy: Id; createdAt: string;
}
export interface Review { id: Id; appointmentId: Id; patientId: Id; doctorId: Id; rating: number; comment: string; createdAt: string }
export interface AppointmentSlot { id: Id; doctorId: Id; appointmentDate: string; startTime: string; isAvailable: boolean }
