import type { Appointment, AppointmentStatus } from './models';
import { AppError } from './errors';

const transitions: Record<AppointmentStatus, readonly AppointmentStatus[]> = {
  pending: ['confirmed', 'cancelled'], confirmed: ['completed', 'cancelled', 'no_show'],
  completed: [], cancelled: [], no_show: [],
};
export function canTransitionAppointment(from: AppointmentStatus, to: AppointmentStatus): boolean { return transitions[from].includes(to); }
export function assertAppointmentTransition(from: AppointmentStatus, to: AppointmentStatus): void {
  if (!canTransitionAppointment(from, to)) throw new AppError('VALIDATION_ERROR', `Invalid appointment status transition: ${from} -> ${to}`);
}
export function requestAppointmentReschedule(appointment: Appointment, newDate: string, newStartTime: string, now = new Date()): Appointment {
  if (appointment.rescheduleCount >= 2) throw new AppError('RESCHEDULE_LIMIT_REACHED');
  const appointmentAt = new Date(`${appointment.appointmentDate}T${appointment.startTime}`);
  const hoursUntil = (appointmentAt.getTime() - now.getTime()) / 3_600_000;
  const requiresClinicApproval = hoursUntil < 24;
  return {
    ...appointment,
    ...(!requiresClinicApproval ? { appointmentDate: newDate, startTime: newStartTime } : {}),
    rescheduleCount: appointment.rescheduleCount + 1,
    rescheduleRequest: { status: requiresClinicApproval ? 'pending_approval' : 'approved', requestedDate: newDate, requestedStartTime: newStartTime, requestedAt: now.toISOString(), requiresClinicApproval },
    updatedAt: now.toISOString(),
  };
}
export function assertReviewAllowed(appointment: Appointment, existingReview: boolean): void {
  if (appointment.status !== 'completed') throw new AppError('VALIDATION_ERROR', 'Reviews require a completed appointment');
  if (existingReview) throw new AppError('VALIDATION_ERROR', 'An appointment can only have one review');
}
export function assertClinicScope(resourceClinicId: string, actorClinicId: string): void {
  if (resourceClinicId !== actorClinicId) throw new AppError('FORBIDDEN');
}
