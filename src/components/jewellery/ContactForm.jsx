import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleCheck } from 'lucide-react';
import { TextField, SelectField, TextAreaField, CheckboxField } from '@/components/ui/Field';
import { contactSchema } from '@/utils/validation';
import { submitContact } from '@/services/enquiryService';
import { toast } from '@/store/useToastStore';
import { useTranslation } from '@/i18n';

const INTERESTS = ['bridal', 'gold', 'diamond', 'silver', 'custom', 'other'];

export default function ContactForm() {
  const { t, lang } = useTranslation();
  const schema = useMemo(() => contactSchema(t), [t]);
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { name: '', phone: '', email: '', interest: '', message: '', consent: false } });

  const onSubmit = async (values) => {
    try {
      await submitContact({ ...values, language: lang });
      toast({ message: t('forms.successContact'), tone: 'success' });
      setSent(true);
      reset();
    } catch {
      toast({ message: t('forms.error'), tone: 'error' });
    }
  };

  if (sent) {
    return (
      <div className="border border-line bg-surface p-8" role="status">
        <CircleCheck className="size-8 text-success" strokeWidth={1.25} aria-hidden="true" />
        <p className="t-title mt-4 text-charcoal">{t('forms.successContact')}</p>
        <button type="button" onClick={() => setSent(false)} className="link-line-static mt-6 text-sm font-medium text-burgundy">
          {t('contactPage.formTitle')}
        </button>
      </div>
    );
  }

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
      <SelectField
        label={t('forms.interest')}
        required
        placeholder="—"
        options={INTERESTS.map((v) => ({ value: v, label: t(`forms.interests.${v}`) }))}
        error={errors.interest?.message}
        className="sm:col-span-2"
        {...register('interest')}
      />
      <TextAreaField
        label={t('forms.message')}
        required
        rows={5}
        placeholder={t('forms.messagePlaceholder')}
        error={errors.message?.message}
        className="sm:col-span-2"
        {...register('message')}
      />
      <CheckboxField label={t('forms.consent')} error={errors.consent?.message} className="sm:col-span-2" {...register('consent')} />
      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto sm:min-w-48">
          {isSubmitting ? t('forms.sending') : t('forms.submitContact')}
        </button>
      </div>
    </form>
  );
}
