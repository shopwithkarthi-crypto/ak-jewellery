import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField, CheckboxField, RadioGroupField } from '@/components/ui/Field';
import { callbackSchema } from '@/utils/validation';
import { submitCallback } from '@/services/enquiryService';
import { toast } from '@/store/useToastStore';
import { useTranslation } from '@/i18n';

/** Short callback request, used from the product page. */
export default function CallbackForm({ product, onDone }) {
  const { t, lang } = useTranslation();
  const schema = useMemo(() => callbackSchema(t), [t]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { name: '', phone: '', slot: 'morning', consent: false } });

  const onSubmit = async (values) => {
    try {
      await submitCallback({ ...values, product: product?.code, language: lang });
      toast({ message: t('forms.successCallback'), tone: 'success' });
      onDone?.();
    } catch {
      toast({ message: t('forms.error'), tone: 'error' });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <TextField label={t('forms.name')} required autoComplete="name" error={errors.name?.message} {...register('name')} />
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
      <RadioGroupField
        legend={t('forms.callbackTime')}
        options={[
          { value: 'morning', label: t('forms.morning') },
          { value: 'afternoon', label: t('forms.afternoon') },
          { value: 'evening', label: t('forms.evening') },
        ]}
        error={errors.slot?.message}
        {...register('slot')}
      />
      <CheckboxField label={t('forms.consent')} error={errors.consent?.message} {...register('consent')} />
      <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full disabled:opacity-60">
        {isSubmitting ? t('forms.sending') : t('forms.submitCallback')}
      </button>
    </form>
  );
}
