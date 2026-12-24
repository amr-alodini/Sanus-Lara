export type AppErrorCode = 'VALIDATION_ERROR' | 'NOT_FOUND' | 'UNAUTHORIZED' | 'FORBIDDEN' | 'SLOT_UNAVAILABLE' | 'BOOKING_CONFLICT' | 'RESCHEDULE_LIMIT_REACHED' | 'RESCHEDULE_APPROVAL_REQUIRED' | 'NETWORK_ERROR' | 'SERVER_ERROR';
const arabicMessages: Record<AppErrorCode, string> = {
  VALIDATION_ERROR: 'يرجى التحقق من البيانات المدخلة.', NOT_FOUND: 'العنصر المطلوب غير موجود.',
  UNAUTHORIZED: 'يرجى تسجيل الدخول للمتابعة.', FORBIDDEN: 'ليس لديك صلاحية لتنفيذ هذا الإجراء.',
  SLOT_UNAVAILABLE: 'هذا الموعد غير متاح. يرجى اختيار موعد آخر.', BOOKING_CONFLICT: 'تم حجز هذا الموعد للتو. اختر موعداً آخر.',
  RESCHEDULE_LIMIT_REACHED: 'لا يمكن تغيير الموعد أكثر من مرتين.', RESCHEDULE_APPROVAL_REQUIRED: 'طلب تغيير الموعد يحتاج إلى موافقة العيادة.',
  NETWORK_ERROR: 'تعذر الاتصال بالخدمة. تحقق من اتصالك وحاول مجدداً.', SERVER_ERROR: 'حدث خطأ غير متوقع. حاول مجدداً لاحقاً.',
};
export class AppError extends Error {
  readonly userMessage: string;
constructor(readonly code: AppErrorCode, message = arabicMessages[code], readonly status?: number) {
    super(message); this.name = 'AppError'; this.userMessage = arabicMessages[code];
  }
}
export function toAppError(error: unknown): AppError {
  return error instanceof AppError ? error : new AppError('NETWORK_ERROR', error instanceof Error ? error.message : undefined);
}
export { arabicMessages };
