import axios from 'axios';

export type ParsedApiErrorType =
  | 'validation'
  | 'location_unavailable'
  | 'service_unavailable'
  | 'network'
  | 'unknown';

export interface ParsedApiError {
  type: ParsedApiErrorType;
  title: string;
  message: string;
  detail?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractMessage(raw: unknown): string {
  if (Array.isArray(raw)) return raw.join('\n');
  if (typeof raw === 'string') return raw;
  return '';
}

export function getApiErrorMessage(err: unknown): ParsedApiError {
  if (!axios.isAxiosError(err)) {
    return {
      type: 'unknown',
      title: 'Помилка',
      message: 'Сталася непередбачена помилка. Спробуйте пізніше.',
    };
  }

  if (!err.response) {
    return {
      type: 'network',
      title: 'Backend недоступний',
      message:
        'Не вдалося підключитися до backend-сервера. Перевірте інтернет або спробуйте пізніше.',
    };
  }

  const status = err.response.status;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = err.response.data as Record<string, any>;

  if (status === 400) {
    const raw = data?.message;
    const msg = extractMessage(raw) || 'Перевірте введені дані.';
    return {
      type: 'validation',
      title: 'Некоректні дані',
      message: `Перевірте введені дані: ${msg}`,
    };
  }

  if (status === 422) {
    const availability = data?.availability;
    const reason = availability?.reason ?? data?.reason;

    if (reason === 'outside_ukraine') {
      return {
        type: 'location_unavailable',
        title: 'Локація поза межами України',
        message: 'BizSpot наразі підтримує аналіз лише для локацій в Україні.',
      };
    }

    if (reason === 'restricted_safety_area') {
      return {
        type: 'location_unavailable',
        title: 'Аналіз недоступний для вибраної локації',
        message:
          'Стандартна оцінка бізнес-ідеї для цієї території недоступна через обмежену надійність ринкових даних та безпекові ризики.',
      };
    }

    return {
      type: 'location_unavailable',
      title: 'Аналіз недоступний',
      message: data?.message || 'Для вибраної локації аналіз недоступний.',
    };
  }

  if (status === 503) {
    const msg = extractMessage(data?.message);
    return {
      type: 'service_unavailable',
      title: 'Сервіс тимчасово недоступний',
      message: 'Сервіс тимчасово недоступний. Спробуйте ще раз через кілька хвилин.',
      detail: msg || undefined,
    };
  }

  if (status >= 500) {
    return {
      type: 'unknown',
      title: 'Помилка сервера',
      message: 'Сталася внутрішня помилка сервера. Спробуйте пізніше.',
    };
  }

  return {
    type: 'unknown',
    title: 'Помилка',
    message: extractMessage(data?.message) || `Сталася помилка (${status}). Спробуйте пізніше.`,
  };
}
