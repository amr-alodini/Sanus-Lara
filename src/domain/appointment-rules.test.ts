import { describe, expect, it } from 'vitest';
import type { Appointment } from './models';
import {
  assertAppointmentTransition,
  assertClinicScope,
  assertReviewAllowed,
  canTransitionAppointment,
  requestAppointmentReschedule,
} from './appointment-rules';

function appointment(overrides: Partial<Appointment> = {}): Appointment {
  return {
    id: 'appointment-test',
    patientId: 'patient-test',
    clinicId: 'clinic-test',
    doctorId: 'doctor-test',
    appointmentDate: '2031-01-02',
    startTime: '12:00',
    status: 'confirmed',
    rescheduleCount: 0,
    createdAt: '2030-01-01T00:00:00.000Z',
    updatedAt: '2030-01-01T00:00:00.000Z',
    ...overrides,
  };
}

describe('appointment status transitions', () => {
  it('allows only the specified transitions', () => {
    expect(canTransitionAppointment('pending', 'confirmed')).toBe(true);
    expect(canTransitionAppointment('pending', 'cancelled')).toBe(true);
    expect(canTransitionAppointment('confirmed', 'completed')).toBe(true);
    expect(canTransitionAppointment('confirmed', 'cancelled')).toBe(true);
    expect(canTransitionAppointment('confirmed', 'no_show')).toBe(true);
    expect(canTransitionAppointment('pending', 'completed')).toBe(false);
    expect(canTransitionAppointment('completed', 'confirmed')).toBe(false);
    expect(() => assertAppointmentTransition('pending', 'completed')).toThrow();
  });
});

describe('appointment rescheduling', () => {
  const now = new Date(2031, 0, 1, 12, 0, 0);

  it('allows at most two reschedule requests', () => {
    expect(requestAppointmentReschedule(appointment({ rescheduleCount: 1 }), '2031-01-04', '13:00', now).rescheduleCount).toBe(2);
    expect(() => requestAppointmentReschedule(appointment({ rescheduleCount: 2 }), '2031-01-04', '13:00', now)).toThrowError(
      expect.objectContaining({ code: 'RESCHEDULE_LIMIT_REACHED' }),
    );
  });

  it('requires clinic approval strictly inside the 24-hour window', () => {
    const exactly24Hours = requestAppointmentReschedule(
      appointment(),
      '2031-01-05',
      '14:00',
      new Date(2031, 0, 1, 12, 0, 0),
    );
    const inside24Hours = requestAppointmentReschedule(
      appointment(),
      '2031-01-05',
      '14:00',
      new Date(2031, 0, 1, 12, 1, 0),
    );

    expect(exactly24Hours.rescheduleRequest?.requiresClinicApproval).toBe(false);
    expect(exactly24Hours.appointmentDate).toBe('2031-01-05');
    expect(inside24Hours.rescheduleRequest?.requiresClinicApproval).toBe(true);
    expect(inside24Hours.rescheduleRequest?.status).toBe('pending_approval');
    expect(inside24Hours.appointmentDate).toBe('2031-01-02');
  });
});

describe('review eligibility and clinic scoping', () => {
  it('allows reviews only after completion and prevents duplicates', () => {
    expect(() => assertReviewAllowed(appointment({ status: 'completed' }), false)).not.toThrow();
    expect(() => assertReviewAllowed(appointment({ status: 'pending' }), false)).toThrow();
    expect(() => assertReviewAllowed(appointment({ status: 'completed' }), true)).toThrow();
  });

  it('rejects resources belonging to another clinic', () => {
    expect(() => assertClinicScope('clinic-cairo', 'clinic-cairo')).not.toThrow();
    expect(() => assertClinicScope('clinic-alex', 'clinic-cairo')).toThrowError(
      expect.objectContaining({ code: 'FORBIDDEN' }),
    );
  });
});
