import { Languages } from 'lucide-react';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/format';

/** Switches between English and Tamil. The label is shown in the target language. */
export default function LanguageToggle({ className, compact = false, showIcon = true }) {
  const { t, lang, setLang } = useTranslation();
  const target = lang === 'en' ? 'ta' : 'en';
  return (
    <button
      type="button"
      onClick={() => setLang(target)}
      className={cn('inline-flex min-h-10 items-center gap-1.5 rounded-sm px-2 text-[0.8125rem] font-medium transition-opacity hover:opacity-75', className)}
    >
      {showIcon && <Languages className="size-4" strokeWidth={1.5} aria-hidden="true" />}
      <span lang={target === 'ta' ? 'ta' : 'en'} aria-hidden={compact || undefined}>
        {compact ? (target === 'ta' ? 'த' : 'EN') : t('common.switchLanguage')}
      </span>
      {/* The accessible name keeps the visible label and says what it does. */}
      <span className="sr-only">{compact ? t('common.switchLanguageLabel') : ` (${t('common.switchLanguageLabel')})`}</span>
    </button>
  );
}
