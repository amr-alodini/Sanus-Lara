import { AppError } from '@/domain/errors';
import { assertAppointmentTransition, assertClinicScope, assertReviewAllowed, requestAppointmentReschedule } from '@/domain/appointment-rules';
import type { Appointment, MedicalRecord, MedicalRecordFile, Review } from '@/domain/models';
import type { AppointmentListRequest, CreateBookingRequest, CreateMedicalRecordRequest, CreateReviewRequest, GetSlotsRequest, ListQuery, PageResponse, RecordCashPaymentRequest, RescheduleRequest, UploadMedicalFileRequest } from '@/domain/dtos';
import { appointments as seedAppointments, clinics as seedClinics, doctors as seedDoctors, medicalRecordFiles as seedFiles, medicalRecords as seedRecords, patients as seedPatients, payments as seedPayments, people as seedPeople, reviews as seedReviews, schedules, specialties, users } from '@/mocks/data';
import { mockScenarios } from '@/mocks/scenarios';
import type { ServiceBundle } from './contracts';

const clone = <T,>(value: T): T => structuredClone(value);
let appointments = clone(seedAppointments), clinics = clone(seedClinics), doctors = clone(seedDoctors);
let payments = clone(seedPayments), medicalRecords = clone(seedRecords), files = clone(seedFiles), reviews = clone(seedReviews);
let session: Awaited<ReturnType<ServiceBundle['auth']['getCurrentSession']>> = null;
const delay = async (): Promise<void> => {
  await new Promise<void>((resolve) => globalThis.setTimeout(resolve, 12));
  if (mockScenarios.current === 'network_failure') throw new AppError('NETWORK_ERROR');
};
const page = <T,>(items: T[], params?: Pick<ListQuery, 'page' | 'pageSize'>): PageResponse<T> => {
  const pageNumber = Math.max(1, params?.page ?? 1), pageSize = Math.max(1, params?.pageSize ?? 50);
  const filtered = mockScenarios.current === 'empty' ? [] : items;
  return { items: filtered.slice((pageNumber - 1) * pageSize, pageNumber * pageSize), total: filtered.length, page: pageNumber, pageSize };
};
const requireItem = <T,>(item: T | undefined): T => { if (!item) throw new AppError('NOT_FOUND'); return item; };
const isRecordInSessionScope = (record: MedicalRecord): boolean => {
  const currentSession = session;
  if (!currentSession) return true;
  const appointment = appointments.find((item) => item.id === record.appointmentId);
  if (!appointment || appointment.clinicId !== currentSession.user.clinicId) return false;
  if (currentSession.user.role === 'doctor') return record.doctorId === doctors.find((doctor) => doctor.userId === currentSession.user.id)?.id;
  return true;
};
const getSlots = (params: GetSlotsRequest) => {
  const day = new Date(`${params.appointmentDate}T12:00:00`).getDay();
  const matching = schedules.filter((schedule) => schedule.doctorId === params.doctorId && schedule.dayOfWeek === day && schedule.isAvailable);
  const occupied = new Set(appointments.filter((appointment) => appointment.doctorId === params.doctorId && appointment.appointmentDate === params.appointmentDate && appointment.status !== 'cancelled').map((appointment) => appointment.startTime));
  return matching.flatMap((schedule) => {
    const [startHour, startMinute] = schedule.startTime.split(':').map(Number), [endHour, endMinute] = schedule.endTime.split(':').map(Number);
    const start = startHour * 60 + startMinute, end = endHour * 60 + endMinute;
    return Array.from({ length: Math.max(0, Math.floor((end - start) / schedule.slotDurationMinutes)) }, (_, index) => {
      const minute = start + index * schedule.slotDurationMinutes, startTime = `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`;
      return { id: `${params.doctorId}-${params.appointmentDate}-${startTime}`, doctorId: params.doctorId, appointmentDate: params.appointmentDate, startTime, isAvailable: !occupied.has(startTime) };
    });
  });
};
const appointmentPage = (params: AppointmentListRequest, scope?: 'clinic' | 'doctor') => {
  let list = appointments;
  if (params.patientId) list = list.filter((item) => item.patientId === params.patientId);
  if (params.clinicId) list = list.filter((item) => item.clinicId === params.clinicId);
  if (params.doctorId) list = list.filter((item) => item.doctorId === params.doctorId);
  if (params.status) list = list.filter((item) => item.status === params.status);
  if (params.fromDate) list = list.filter((item) => item.appointmentDate >= params.fromDate!);
  if (params.toDate) list = list.filter((item) => item.appointmentDate <= params.toDate!);
  if (session?.user.role === 'employee' && (scope === 'clinic' || scope === 'doctor')) list = list.filter((item) => item.clinicId === session!.user.clinicId);
  if (session?.user.role === 'doctor' && (scope === 'clinic' || scope === 'doctor')) list = list.filter((item) => item.clinicId === session!.user.clinicId && item.doctorId === doctors.find((doctor) => doctor.userId === session!.user.id)?.id);
  return page(list, params);
};
const assertAppointmentClinicAccess = (appointment: Appointment): void => {
  const actor = session;
  if (!actor) return;
  assertClinicScope(appointment.clinicId, actor.user.clinicId);
  if (actor.user.role === 'doctor' && doctors.find((doctor) => doctor.userId === actor.user.id)?.id !== appointment.doctorId) {
    throw new AppError('FORBIDDEN');
  }
};
export const mockServices: ServiceBundle = {
  auth: {
    async login(request) { await delay(); const user = users.find((entry) => entry.username === request.username && entry.isActive); if (!user || !request.password) throw new AppError('UNAUTHORIZED'); session = { user: clone(user), token: `mock-session-${user.id}` }; return clone(session); },
    async logout() { await delay(); session = null; }, async getCurrentSession() { await delay(); return clone(session); },
  },
  clinics: {
    async getClinics(params) { await delay(); return page(clinics.filter((clinic) => !params?.search || clinic.name.includes(params.search)), params); },
    async getClinicById(id) { await delay(); return clone(requireItem(clinics.find((clinic) => clinic.id === id))); },
    async searchClinics(params) { return this.getClinics(params); }, async getSpecialties() { await delay(); return { items: mockScenarios.current === 'empty' ? [] : clone(specialties) }; },
  },
  doctors: {
    async getDoctors(params) { await delay(); return page(doctors.filter((doctor) => (!params?.clinicId || doctor.clinicId === params.clinicId) && (!params?.specialtyId || doctor.specialtyId === params.specialtyId) && (!params?.search || doctor.fullName.includes(params.search))), params); },
    async getDoctorById(id) { await delay(); return clone(requireItem(doctors.find((doctor) => doctor.id === id))); },
    async getDoctorsByClinic(clinicId) { return this.getDoctors({ clinicId }); }, async getDoctorsBySpecialty(specialtyId) { return this.getDoctors({ specialtyId }); },
    async getAvailableSlots(params) { await delay(); return { slots: mockScenarios.current === 'empty' ? [] : getSlots(params) }; },
  },
  appointments: {
    async getAvailableSlots(params) { await delay(); return { slots: mockScenarios.current === 'empty' ? [] : getSlots(params) }; },
    async createBooking(request: CreateBookingRequest) {
      await delay(); const doctor = requireItem(doctors.find((item) => item.id === request.doctorId));
      if (doctor.clinicId !== request.clinicId) throw new AppError('FORBIDDEN');
      const slot = getSlots({ doctorId: request.doctorId, appointmentDate: request.appointmentDate }).find((item) => item.id === request.slotId && item.isAvailable);
      if (mockScenarios.current === 'booking_conflict' || !slot) throw new AppError('BOOKING_CONFLICT');
      requireItem(seedPatients.find((patient) => patient.id === request.patientId));
      const now = new Date().toISOString(); const appointment: Appointment = { id: `ap-${crypto.randomUUID()}`, clinicId: request.clinicId, doctorId: request.doctorId, patientId: request.patientId, appointmentDate: request.appointmentDate, startTime: slot.startTime, status: 'pending', reason: request.reason, rescheduleCount: 0, createdAt: now, updatedAt: now };
      appointments.push(appointment); return { appointment: clone(appointment), confirmationMessage: 'تم استلام طلب الحجز بنجاح.' };
    },
    async getAppointmentById(id) { await delay(); const appointment = requireItem(appointments.find((item) => item.id === id)); assertAppointmentClinicAccess(appointment); return { appointment: clone(appointment) }; },
    async getPatientAppointments(params) { await delay(); return appointmentPage(params); }, async getClinicAppointments(params) { await delay(); return appointmentPage(params, 'clinic'); }, async getDoctorAppointments(params) { await delay(); return appointmentPage(params, 'doctor'); },
    async confirmAppointment(id) { await delay(); const appointment = requireItem(appointments.find((item) => item.id === id)); assertAppointmentClinicAccess(appointment); assertAppointmentTransition(appointment.status, 'confirmed'); appointment.status = 'confirmed'; appointment.updatedAt = new Date().toISOString(); return { appointment: clone(appointment) }; },
    async cancelAppointment(id) { await delay(); const appointment = requireItem(appointments.find((item) => item.id === id)); assertAppointmentClinicAccess(appointment); assertAppointmentTransition(appointment.status, 'cancelled'); appointment.status = 'cancelled'; appointment.updatedAt = new Date().toISOString(); return { appointment: clone(appointment) }; },
    async updateStatus(id, status) { await delay(); const appointment = requireItem(appointments.find((item) => item.id === id)); assertAppointmentClinicAccess(appointment); assertAppointmentTransition(appointment.status, status); appointment.status = status; appointment.updatedAt = new Date().toISOString(); return { appointment: clone(appointment) }; },
    async requestReschedule(id, request: RescheduleRequest) { await delay(); const appointment = requireItem(appointments.find((item) => item.id === id)); assertAppointmentClinicAccess(appointment); const slot = getSlots({ doctorId: appointment.doctorId, appointmentDate: request.newDate }).find((entry) => entry.id === request.newSlotId && entry.isAvailable); if (!slot) throw new AppError('BOOKING_CONFLICT'); const updated = requestAppointmentReschedule(appointment, request.newDate, slot.startTime, request.now ? new Date(request.now) : new Date()); Object.assign(appointment, updated); return { appointment: clone(appointment), requiresClinicApproval: Boolean(updated.rescheduleRequest?.requiresClinicApproval), message: updated.rescheduleRequest?.requiresClinicApproval ? 'يرجى انتظار موافقة العيادة على تغيير الموعد.' : 'تم تغيير الموعد بنجاح.' }; },
    async approveReschedule(id) { await delay(); const appointment = requireItem(appointments.find((item) => item.id === id)); assertAppointmentClinicAccess(appointment); if (appointment.rescheduleRequest?.status !== 'pending_approval') throw new AppError('VALIDATION_ERROR'); appointment.appointmentDate = appointment.rescheduleRequest.requestedDate!; appointment.startTime = appointment.rescheduleRequest.requestedStartTime!; appointment.rescheduleRequest.status = 'approved'; appointment.updatedAt = new Date().toISOString(); return { appointment: clone(appointment) }; },
    async rejectReschedule(id) { await delay(); const appointment = requireItem(appointments.find((item) => item.id === id)); assertAppointmentClinicAccess(appointment); if (appointment.rescheduleRequest?.status !== 'pending_approval') throw new AppError('VALIDATION_ERROR'); appointment.rescheduleRequest.status = 'rejected'; appointment.updatedAt = new Date().toISOString(); return { appointment: clone(appointment) }; },
  },
  patients: {
    async verifyPhone(request) { await delay(); if (!request.phone.trim()) throw new AppError('VALIDATION_ERROR'); return { challengeId: `mock-otp-${request.phone}`, expiresAt: new Date(Date.now() + 300_000).toISOString() }; },
    async verifyOtp(request) { await delay(); if (!request.challengeId.startsWith('mock-otp-') || request.code !== '123456') throw new AppError('UNAUTHORIZED'); const person = requireItem(seedPeople.find((entry) => `mock-otp-${entry.phone}` === request.challengeId)); return { patient: clone(requireItem(seedPatients.find((patient) => patient.personId === person.id))), person: clone(person) }; },
    async getPatientProfile(id) { await delay(); const patient = requireItem(seedPatients.find((entry) => entry.id === id)); return { patient: clone(patient), person: clone(requireItem(seedPeople.find((entry) => entry.id === patient.personId))) }; },
    async getPatientMedicalRecords(id) { await delay(); return page(medicalRecords.filter((record) => record.patientId === id && isRecordInSessionScope(record))); },
  },
  payments: {
    async getPayments(params) { await delay(); let list = payments.filter((payment) => !params?.status || payment.status === params.status); if (session) { if (session.user.role !== 'employee') throw new AppError('FORBIDDEN'); list = list.filter((payment) => appointments.find((appointment) => appointment.id === payment.appointmentId)?.clinicId === session!.user.clinicId); } return page(list, params); },
    async recordCashPayment(request: RecordCashPaymentRequest) { await delay(); if (!session || session.user.role !== 'employee') throw new AppError('FORBIDDEN'); const appointment = requireItem(appointments.find((item) => item.id === request.appointmentId)); assertClinicScope(appointment.clinicId, session.user.clinicId); const existing = payments.find((payment) => payment.appointmentId === request.appointmentId); if (existing?.status === 'paid') throw new AppError('VALIDATION_ERROR'); if (!Number.isFinite(request.amount) || request.amount <= 0) throw new AppError('VALIDATION_ERROR'); const payment = existing ?? { id: `pay-${crypto.randomUUID()}`, appointmentId: request.appointmentId, amount: request.amount, status: 'unpaid' as const, method: 'cash' as const, recordedBy: session.user.id }; payment.amount = request.amount; payment.status = 'paid'; payment.paidAt = new Date().toISOString(); payment.recordedBy = session.user.id; if (!existing) payments.push(payment); return clone(payment); },
  },
  medicalRecords: {
    async getMedicalRecords(params) { await delay(); return page(medicalRecords.filter((record) => (!params?.patientId || record.patientId === params.patientId) && (!params?.doctorId || record.doctorId === params.doctorId) && isRecordInSessionScope(record)), params); },
    async createMedicalRecord(request: CreateMedicalRecordRequest) { await delay(); const appointment = requireItem(appointments.find((item) => item.id === request.appointmentId)); if (appointment.patientId !== request.patientId || appointment.doctorId !== request.doctorId) throw new AppError('VALIDATION_ERROR'); const doctor = requireItem(doctors.find((item) => item.id === request.doctorId && item.clinicId === appointment.clinicId)); if (session && (session.user.role !== 'doctor' || doctor.userId !== session.user.id)) throw new AppError('FORBIDDEN'); if (session) assertClinicScope(appointment.clinicId, session.user.clinicId); const record: MedicalRecord = { ...request, id: `mr-${crypto.randomUUID()}`, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }; medicalRecords.push(record); return clone(record); },
    async uploadMedicalFile(request: UploadMedicalFileRequest) { await delay(); const record = requireItem(medicalRecords.find((item) => item.id === request.medicalRecordId)); if (!isRecordInSessionScope(record)) throw new AppError('FORBIDDEN'); const file: MedicalRecordFile = { ...request, uploadedBy: session?.user.id ?? request.uploadedBy, id: `mf-${crypto.randomUUID()}`, createdAt: new Date().toISOString() }; files.push(file); return clone(file); },
  },
  reviews: {
    async createReview(request: CreateReviewRequest) { await delay(); const appointment = requireItem(appointments.find((item) => item.id === request.appointmentId)); assertReviewAllowed(appointment, reviews.some((review) => review.appointmentId === request.appointmentId)); if (!Number.isInteger(request.rating) || request.rating < 1 || request.rating > 5) throw new AppError('VALIDATION_ERROR'); const doctor = requireItem(doctors.find((entry) => entry.id === appointment.doctorId)); if (appointment.patientId !== request.patientId) throw new AppError('FORBIDDEN'); const review: Review = { id: `re-${crypto.randomUUID()}`, appointmentId: request.appointmentId, patientId: request.patientId, doctorId: doctor.id, rating: request.rating, comment: request.comment, createdAt: new Date().toISOString() }; reviews.push(review); return clone(review); },
    async getDoctorReviews(doctorId: string, params?: ListQuery) { await delay(); return page(reviews.filter((review) => review.doctorId === doctorId), params); },
  },
};
export function resetMockData(): void { appointments = clone(seedAppointments); clinics = clone(seedClinics); doctors = clone(seedDoctors); payments = clone(seedPayments); medicalRecords = clone(seedRecords); files = clone(seedFiles); reviews = clone(seedReviews); session = null; }
