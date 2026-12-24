import { afterEach, describe, expect, it } from 'vitest';
import { resetMockData, mockServices } from './mock-services';

afterEach(() => resetMockData());

describe('mock payment and clinic service rules', () => {
  it('records payment as paid cash only', async () => {
    await mockServices.auth.login({ username: 'staff.cairo', password: 'mock-password' });

    const payment = await mockServices.payments.recordCashPayment({
      appointmentId: 'ap-1',
      amount: 450,
      recordedBy: 'ignored-client-identity',
    });

    expect(payment).toMatchObject({ status: 'paid', method: 'cash', amount: 450, recordedBy: 'us-employee-1' });
  });

  it('prevents a second review for the same completed appointment', async () => {
    await expect(mockServices.reviews.createReview({
      appointmentId: 'ap-3',
      patientId: 'pa-1',
      rating: 4,
      comment: 'Duplicate review attempt',
    })).rejects.toMatchObject({ code: 'VALIDATION_ERROR' });
  });

  it('returns only appointments scoped to the signed-in employee clinic', async () => {
    await mockServices.auth.login({ username: 'staff.cairo', password: 'mock-password' });

    const ownClinic = await mockServices.appointments.getClinicAppointments({ clinicId: 'cl-cairo' });
    const otherClinic = await mockServices.appointments.getClinicAppointments({ clinicId: 'cl-alex' });

    expect(ownClinic.items.length).toBeGreaterThan(0);
    expect(ownClinic.items.every((item) => item.clinicId === 'cl-cairo')).toBe(true);
    expect(otherClinic.items).toHaveLength(0);
    await expect(mockServices.appointments.getAppointmentById('ap-4')).rejects.toMatchObject({ code: 'FORBIDDEN' });
  });
});
