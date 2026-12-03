import { useMemo } from 'react';
import PageHeader from '@/components/common/PageHeader';
import ShowroomDetails, { MapEmbed } from '@/components/common/ShowroomDetails';
import ContactForm from '@/components/jewellery/ContactForm';
import { useSeo } from '@/hooks/useSeo';
import { ROUTES } from '@/constants/routes';
import { breadcrumbSchema, jewelryStoreSchema } from '@/utils/seo';
import { useTranslation } from '@/i18n';

export default function ContactPage() {
  const { t } = useTranslation();
  const schema = useMemo(
    () =>
      [jewelryStoreSchema(), breadcrumbSchema([{ name: t('common.home'), path: '/' }, { name: t('contactPage.title'), path: ROUTES.contact }])].filter(
        Boolean,
      ),
    [t],
  );
  useSeo({ title: t('contactPage.title'), description: t('meta.contactDescription'), path: ROUTES.contact, schema });

  return (
    <>
      <PageHeader title={t('contactPage.title')} lead={t('contactPage.lead')} />

      <div className="container-luxe grid gap-14 pb-24 md:pb-32 lg:grid-cols-12 lg:gap-16">
        <section aria-labelledby="visit-title" className="lg:col-span-5">
          <h2 id="visit-title" className="t-title text-charcoal">
            {t('showroom.title')}
          </h2>
          <ShowroomDetails className="mt-8" />
        </section>

        <section aria-labelledby="form-title" className="border border-line bg-surface p-6 sm:p-10 lg:col-span-7">
          <h2 id="form-title" className="t-title text-charcoal">
            {t('contactPage.formTitle')}
          </h2>
          <div className="mt-8">
            <ContactForm />
          </div>
        </section>
      </div>

      <MapEmbed className="aspect-[4/3] w-full sm:aspect-[21/9]" />
    </>
  );
}
