import type { Appointment, Clinic, Doctor, DoctorSchedule, MedicalRecord, MedicalRecordFile, Patient, Payment, Person, Review, Specialty, User } from '@/domain/models';

export const specialties: Specialty[] = [
  { id: 'sp-cardio', name: 'أمراض القلب', description: 'تشخيص ومتابعة صحة القلب', image: '/images/cardiology.jpg' },
  { id: 'sp-pediatrics', name: 'طب الأطفال', description: 'رعاية صحية متكاملة للأطفال', image: '/images/pediatrics.jpg' },
  { id: 'sp-derma', name: 'الجلدية', description: 'العناية بصحة الجلد', image: '/images/dermatology.jpg' },
];
export const clinics: Clinic[] = [
  { id: 'cl-cairo', name: 'عيادات النيل التخصصية', description: 'رعاية طبية متكاملة في قلب القاهرة.', address: 'المعادي، القاهرة', phone: '+20 2 5550 1200', isActive: true, specialtyIds: ['sp-cardio', 'sp-pediatrics'], createdAt: '2022-04-10T09:00:00.000Z' },
  { id: 'cl-alex', name: 'مركز الإسكندرية الطبي', description: 'فريق طبي متخصص لخدمة العائلة.', address: 'سموحة، الإسكندرية', phone: '+20 3 5550 2310', isActive: true, specialtyIds: ['sp-derma', 'sp-pediatrics'], createdAt: '2021-08-22T10:00:00.000Z' },
  { id: 'cl-giza', name: 'عيادة الجيزة الحديثة', description: 'خدمات تخصصية بمواعيد مرنة.', address: 'الدقي، الجيزة', phone: '+20 2 5550 4880', isActive: true, specialtyIds: ['sp-cardio', 'sp-derma'], createdAt: '2023-01-15T08:30:00.000Z' },
];
export const people: Person[] = [
  { id: 'pe-1', fullName: 'مريم حسن', phone: '+201001234567', email: 'maryam@example.test' },
  { id: 'pe-2', fullName: 'عمر محمود', phone: '+201112223344', email: 'omar@example.test' },
  { id: 'pe-3', fullName: 'ليلى سمير', phone: '+201223344556' },
  { id: 'pe-4', fullName: 'Youssef Adel', phone: '+201005551111', email: 'youssef@example.test' },
];
export const patients: Patient[] = people.map((person, index) => ({ id: `pa-${index + 1}`, personId: person.id, createdAt: `2024-0${index + 1}-12T10:00:00.000Z` }));
export const users: User[] = [
  { id: 'us-doc-1', username: 'dr.sara', displayName: 'د. سارة إبراهيم', role: 'doctor', clinicId: 'cl-cairo', isActive: true },
  { id: 'us-doc-2', username: 'dr.khaled', displayName: 'د. خالد فؤاد', role: 'doctor', clinicId: 'cl-cairo', isActive: true },
  { id: 'us-doc-3', username: 'dr.nour', displayName: 'د. نور أحمد', role: 'doctor', clinicId: 'cl-alex', isActive: true },
  { id: 'us-doc-4', username: 'dr.adel', displayName: 'Dr. Adel Nabil', role: 'doctor', clinicId: 'cl-giza', isActive: true },
  { id: 'us-employee-1', username: 'staff.cairo', displayName: 'منى عبد الله', role: 'employee', clinicId: 'cl-cairo', isActive: true },
  { id: 'us-employee-2', username: 'staff.alex', displayName: 'محمود فوزي', role: 'employee', clinicId: 'cl-alex', isActive: true },
];
export const doctors: Doctor[] = [
  { id: 'do-1', userId: 'us-doc-1', clinicId: 'cl-cairo', specialtyId: 'sp-cardio', fullName: 'د. سارة إبراهيم', bio: 'استشارية أمراض القلب، خبرة 12 عاماً في الرعاية الوقائية.', profileImage: '/images/doctor-sara.jpg', consultationFee: 450, currency: 'EGP', isActive: true },
  { id: 'do-2', userId: 'us-doc-2', clinicId: 'cl-cairo', specialtyId: 'sp-pediatrics', fullName: 'د. خالد فؤاد', bio: 'أخصائي طب الأطفال وحديثي الولادة.', profileImage: '/images/doctor-khaled.jpg', consultationFee: 350, currency: 'EGP', isActive: true },
  { id: 'do-3', userId: 'us-doc-3', clinicId: 'cl-alex', specialtyId: 'sp-derma', fullName: 'د. نور أحمد', bio: 'استشارية الأمراض الجلدية والتجميل العلاجي.', profileImage: '/images/doctor-nour.jpg', consultationFee: 400, currency: 'EGP', isActive: true },
  { id: 'do-4', userId: 'us-doc-4', clinicId: 'cl-giza', specialtyId: 'sp-cardio', fullName: 'Dr. Adel Nabil', bio: 'Consultant cardiologist focused on preventive care.', profileImage: '/images/doctor-adel.jpg', consultationFee: 500, currency: 'EGP', isActive: true },
];
export const schedules: DoctorSchedule[] = doctors.flatMap((doctor, index) => [
  { id: `sc-${index}-sun`, doctorId: doctor.id, dayOfWeek: 0, startTime: '09:00', endTime: '13:00', slotDurationMinutes: 30, isAvailable: true },
  { id: `sc-${index}-tue`, doctorId: doctor.id, dayOfWeek: 2, startTime: '14:00', endTime: '18:00', slotDurationMinutes: 30, isAvailable: true },
]);
export const appointments: Appointment[] = [
  { id: 'ap-1', patientId: 'pa-1', clinicId: 'cl-cairo', doctorId: 'do-1', appointmentDate: '2026-12-28', startTime: '09:00', status: 'pending', reason: 'متابعة ضغط الدم', rescheduleCount: 0, createdAt: '2026-12-20T09:00:00.000Z', updatedAt: '2026-12-20T09:00:00.000Z' },
  { id: 'ap-2', patientId: 'pa-2', clinicId: 'cl-cairo', doctorId: 'do-2', appointmentDate: '2026-12-29', startTime: '10:00', status: 'confirmed', rescheduleCount: 1, createdAt: '2026-12-18T11:00:00.000Z', updatedAt: '2026-12-19T12:00:00.000Z' },
  { id: 'ap-3', patientId: 'pa-1', clinicId: 'cl-cairo', doctorId: 'do-1', appointmentDate: '2026-12-10', startTime: '11:00', status: 'completed', rescheduleCount: 0, createdAt: '2026-12-01T09:00:00.000Z', updatedAt: '2026-12-10T12:00:00.000Z' },
  { id: 'ap-4', patientId: 'pa-3', clinicId: 'cl-alex', doctorId: 'do-3', appointmentDate: '2026-12-12', startTime: '15:00', status: 'cancelled', rescheduleCount: 0, createdAt: '2026-12-08T09:00:00.000Z', updatedAt: '2026-12-09T10:00:00.000Z' },
  { id: 'ap-5', patientId: 'pa-4', clinicId: 'cl-giza', doctorId: 'do-4', appointmentDate: '2026-12-09', startTime: '10:00', status: 'no_show', rescheduleCount: 0, createdAt: '2026-12-05T09:00:00.000Z', updatedAt: '2026-12-09T11:00:00.000Z' },
];
export const payments: Payment[] = [
  { id: 'pay-1', appointmentId: 'ap-3', amount: 450, status: 'paid', method: 'cash', paidAt: '2026-12-10T12:00:00.000Z', recordedBy: 'us-employee-1' },
  { id: 'pay-2', appointmentId: 'ap-1', amount: 450, status: 'unpaid', method: 'cash', recordedBy: 'us-employee-1' },
  { id: 'pay-3', appointmentId: 'ap-2', amount: 350, status: 'unpaid', method: 'cash', recordedBy: 'us-employee-1' },
];
export const medicalRecords: MedicalRecord[] = [{ id: 'mr-1', appointmentId: 'ap-3', patientId: 'pa-1', doctorId: 'do-1', diagnosis: 'متابعة دورية لضغط الدم', prescription: 'الاستمرار على الخطة العلاجية الحالية', notes: 'المؤشرات مستقرة، مراجعة بعد شهر.', createdAt: '2026-12-10T12:00:00.000Z', updatedAt: '2026-12-10T12:00:00.000Z' }];
export const medicalRecordFiles: MedicalRecordFile[] = [{ id: 'mf-1', medicalRecordId: 'mr-1', fileName: 'نتيجة التحاليل.pdf', fileUrl: 'https://example.test/mock-files/lab-results.pdf', fileType: 'application/pdf', uploadedBy: 'us-employee-1', createdAt: '2026-12-10T12:05:00.000Z' }];
export const reviews: Review[] = [{ id: 're-1', appointmentId: 'ap-3', patientId: 'pa-1', doctorId: 'do-1', rating: 5, comment: 'تعامل راقٍ وشرح واضح.', createdAt: '2026-12-11T09:00:00.000Z' }];
