import { z } from 'zod';

/**
 * Zod schemas for every form. Factories take `t` so messages follow the
 * selected language.
 */
const normalisePhone = (value) =>
  String(value || '')
    .replace(/[\s()-]/g, '')
    .replace(/^(\+91|0091|91(?=\d{10}$)|0(?=\d{10}$))/, '');

export const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

const fields = (t) => ({
  name: z
    .string()
    .trim()
    .min(2, t('forms.errors.name'))
    .max(80, t('forms.errors.name')),
  phone: z
    .string()
    .transform(normalisePhone)
    .pipe(z.string().regex(/^[6-9]\d{9}$/, t('forms.errors.phone'))),
  optionalEmail: z
    .string()
    .trim()
    .refine((v) => v === '' || z.email().safeParse(v).success, t('forms.errors.email')),
  consent: z.boolean().refine((v) => v === true, t('forms.errors.consent')),
});

export const contactSchema = (t) => {
  const f = fields(t);
  return z.object({
    name: f.name,
    phone: f.phone,
    email: f.optionalEmail,
    interest: z.string().min(1, t('forms.errors.interest')),
    message: z.string().trim().min(10, t('forms.errors.message')).max(1500),
    consent: f.consent,
  });
};

export const callbackSchema = (t) => {
  const f = fields(t);
  return z.object({
    name: f.name,
    phone: f.phone,
    slot: z.enum(['morning', 'afternoon', 'evening'], { message: t('forms.errors.time') }),
    consent: f.consent,
  });
};

export const appointmentSchema = (t) => {
  const f = fields(t);
  return z.object({
    name: f.name,
    phone: f.phone,
    email: f.optionalEmail,
    date: z.string().refine((v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && v >= todayISO(), t('forms.errors.date')),
    slot: z.enum(['morning', 'afternoon', 'evening'], { message: t('forms.errors.time') }),
    interest: z.string().min(1, t('forms.errors.interest')),
    visitType: z.enum(['showroom', 'video']),
    message: z.string().trim().max(1500).optional().or(z.literal('')),
    consent: f.consent,
  });
};
