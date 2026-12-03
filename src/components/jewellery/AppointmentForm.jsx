import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleCheck } from 'lucide-react';
import { TextField, SelectField, TextAreaField, CheckboxField, RadioGroupField } from '@/components/ui/Field';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { appointmentSchema, todayISO } from '@/utils/validation';
import { submitAppointment } from '@/services/enquiryService';
import { toast } from '@/store/useToastStore';
import { useTranslation } from '@/i18n';
import { whatsappUrl } from '@/utils/whatsapp';

const INTERESTS = ['bridal', 'gold', 'diamond', 'silver', 'custom', 'other'];

/** Showroom or video appointment request. */
export default function AppointmentForm({ defaultInterest = '', productCode = '' }) {
  const { t, lang } = useTranslation();
  const schema = useMemo(() => appointmentSchema(t), [t]);
  const [done, setDone] = useState(null);
  const doneRef = useRef(null);

  // The confirmation replaces the form, so move focus to it (screen readers read it out).
  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      date: '',
      slot: '',
      interest: defaultInterest,
      visitType: 'showroom',
      message: productCode ? `${productCode} ` : '',
      consent: false,
    },
  });

  const onSubmit = async (values) => {
    try {
      const res = await submitAppointment({ ...values, language: lang });
      const date = new Date(`${values.date}T00:00:00`).toLocaleDateString(lang === 'ta' ? 'ta-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
      setDone({ ...values, date, reference: res.reference });
      reset();
    } catch {
      toast({ message: t('forms.error'), tone: 'error' });
    }
  };

  if (done) {
    const summary = [
      t('whatsapp.msgVisit'),
      `${t('forms.name')}: ${done.name}`,
      `${t('forms.date')}: ${done.date}`,
      `${t('forms.time')}: ${t(`forms.${done.slot}`)}`,
      `${t('forms.interest')} ${t(`forms.interests.${done.interest}`)}`,
    ].join('\n');
    return (
      <div ref={doneRef} tabIndex={-1} className="border border-line bg-surface p-8 outline-none" role="status">
        <CircleCheck className="size-8 text-success" strokeWidth={1.25} aria-hidden="true" />
        <p className="t-title mt-4 text-charcoal">{t('forms.successAppointment', { date: done.date })}</p>
        <p className="t-caption mt-2 text-muted">Ref. {done.reference}</p>
        <a href={whatsappUrl(summary)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-8">
          <WhatsAppIcon width={18} height={18} />
          {t('forms.alsoWhatsApp')}
        </a>
      </div>
    );
  }

  const slots = [
    { value: 'morning', label: t('forms.morning') },
    { value: 'afternoon', label: t('forms.afternoon') },
    { value: 'evening', label: t('forms.evening') },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      <TextField label={t('forms.name')} required autoComplete="name" error={errors.name?.message} className="sm:col-span-2" {...register('name')} />
      <TextField
        label={t('forms.phone')}
        required
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        hint={t('forms.phoneHint')}
        error={errors.phone?.message}
        {...register('phone')}
      />
      <TextField label={t('forms.email')} optional type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
      <TextField label={t('forms.date')} required type="date" min={todayISO()} error={errors.date?.message} {...register('date')} />
      <SelectField label={t('forms.time')} required placeholder="—" options={slots} error={errors.slot?.message} {...register('slot')} />
      <SelectField
        label={t('forms.interest')}
        required
        placeholder="—"
        options={INTERESTS.map((v) => ({ value: v, label: t(`forms.interests.${v}`) }))}
        error={errors.interest?.message}
        className="sm:col-span-2"
        {...register('interest')}
      />
      <RadioGroupField
        legend={t('forms.visitType')}
        options={[
          { value: 'showroom', label: t('forms.visitShowroom') },
          { value: 'video', label: t('forms.visitVideo') },
        ]}
        className="sm:col-span-2"
        {...register('visitType')}
      />
      <TextAreaField
        label={t('forms.message')}
        optional
        placeholder={t('forms.messagePlaceholder')}
        error={errors.message?.message}
        className="sm:col-span-2"
        {...register('message')}
      />
      <CheckboxField label={t('forms.consent')} error={errors.consent?.message} className="sm:col-span-2" {...register('consent')} />
      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto sm:min-w-56">
          {isSubmitting ? t('forms.sending') : t('forms.submitAppointment')}
        </button>
      </div>
    </form>
  );
}
