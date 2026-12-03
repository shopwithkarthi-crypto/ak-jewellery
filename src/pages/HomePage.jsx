import { useEffect, useMemo } from 'react';
import ScrollProgress from '@/components/common/ScrollProgress';
import HeroSection from '@/components/home/HeroSection';
import StorySection from '@/components/home/StorySection';
import CategoriesSection from '@/components/home/CategoriesSection';
import HeritageChapter from '@/components/home/HeritageChapter';
import CraftChapter from '@/components/home/CraftChapter';
import CollectionsChapter from '@/components/home/CollectionsChapter';
import BestsellersSection from '@/components/home/BestsellersSection';
import BridalChapter from '@/components/home/BridalChapter';
import TraditionModernChapter from '@/components/home/TraditionModernChapter';
import TrustSection from '@/components/home/TrustSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import ShowroomSection from '@/components/home/ShowroomSection';
import ClosingChapter from '@/components/home/ClosingChapter';
import { ScrollTrigger } from '@/lib/gsap';
import { useSeo } from '@/hooks/useSeo';
import { jewelryStoreSchema, organizationSchema } from '@/utils/seo';
import { useTranslation } from '@/i18n';

/**
 * The homepage is a single story in seven chapters, with the shopping
 * sections (categories, bestsellers, trust, showroom) placed between them
 * where a visitor is most likely to want them.
 */
export default function HomePage() {
  const { t, lang } = useTranslation();
  const schema = useMemo(() => [organizationSchema(), jewelryStoreSchema()].filter(Boolean), []);

  useSeo({ title: t('meta.homeTitle'), description: t('meta.homeDescription'), path: '/', schema });

  // Tamil text wraps differently, so pinned sections need fresh measurements.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang]);

  return (
    <>
      <ScrollProgress />
      <HeroSection />
      <StorySection />
      <CategoriesSection />
      <HeritageChapter />
      <CraftChapter />
      <CollectionsChapter />
      <BestsellersSection />
      <BridalChapter />
      <TraditionModernChapter />
      <TrustSection />
      <TestimonialsSection />
      <ShowroomSection />
      <ClosingChapter />
    </>
  );
}
