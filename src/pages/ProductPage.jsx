import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router';
import { Share2 } from 'lucide-react';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { AccordionItem } from '@/components/ui/Accordion';
import { ProductDetailSkeleton } from '@/components/ui/Skeleton';
import { WhatsAppIcon } from '@/components/ui/Icons';
import EmptyState from '@/components/common/EmptyState';
import SectionHeading from '@/components/common/SectionHeading';
import ProductGallery from '@/components/jewellery/ProductGallery';
import ProductSpecs from '@/components/jewellery/ProductSpecs';
import PriceTag from '@/components/jewellery/PriceTag';
import PriceBreakdown from '@/components/jewellery/PriceBreakdown';
import EnquiryActions from '@/components/jewellery/EnquiryActions';
import ProductGrid from '@/components/jewellery/ProductGrid';
import { useProduct } from '@/hooks/useProducts';
import { useSeo } from '@/hooks/useSeo';
import { useUIStore } from '@/store/useUIStore';
import { getRelatedProducts } from '@/services/productService';
import { getCategory } from '@/data/categories';
import { getCollection } from '@/data/collections';
import { CLAIMS, SHOW_SAMPLE_NOTICE } from '@/constants/business';
import { ROUTES } from '@/constants/routes';
import { breadcrumbSchema, productSchema } from '@/utils/seo';
import { localize } from '@/utils/format';
import { whatsappUrl } from '@/utils/whatsapp';
import { toast } from '@/store/useToastStore';
import { useTranslation } from '@/i18n';

export default function ProductPage() {
  const { slug } = useParams();
  const { loading, product } = useProduct(slug);

  if (loading) return <ProductDetailSkeleton />;
  if (!product) return <MissingProduct />;
  return <ProductView product={product} />;
}

function MissingProduct() {
  const { t } = useTranslation();
  useSeo({ title: t('product.notFoundTitle'), noindex: true });
  return (
    <div className="container-luxe py-16">
      <EmptyState title={t('product.notFoundTitle')} text={t('product.notFoundText')}>
        <Link to={ROUTES.allJewellery} className="btn btn-primary">
          {t('notFound.browse')}
        </Link>
        <a href={whatsappUrl(t('whatsapp.msgGeneral'))} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          <WhatsAppIcon width={16} height={16} />
          {t('whatsapp.button')}
        </a>
      </EmptyState>
    </div>
  );
}

function ProductView({ product }) {
  const { t, l, lang } = useTranslation();
  const setActiveProduct = useUIStore((s) => s.setActiveProduct);
  const category = getCategory(product.categories[0]);
  const collection = getCollection(product.collection);
  const related = useMemo(() => getRelatedProducts(product, 4), [product]);
  const name = l(product.name);
  const path = ROUTES.product(product.slug);
  const isGold = product.metal !== 'silver';

  // Lets the floating WhatsApp button offer an enquiry about this piece.
  useEffect(() => {
    setActiveProduct(product);
    return () => setActiveProduct(null);
  }, [product, setActiveProduct]);

  const crumbs = useMemo(
    () => [
      { label: t('common.home'), to: '/' },
      { label: t('nav.allJewellery'), to: ROUTES.allJewellery },
      ...(category ? [{ label: l(category.name), to: ROUTES.category(category.slug) }] : []),
      { label: name },
    ],
    [t, l, category, name],
  );

  const schema = useMemo(
    () => [productSchema(product, path), breadcrumbSchema(crumbs.map((c) => ({ name: c.label, path: c.to || path })))],
    [product, path, crumbs],
  );
  useSeo({
    title: `${name} (${product.code})`,
    description: `${localize(product.name, lang)}: ${t(`purity.${product.purity}`)}, ${product.grossWeight} g. ${localize(product.description, lang)}`.slice(0, 160),
    path,
    image: product.images[0]?.id,
    type: 'product',
    schema,
  });

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: name, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast(t('product.linkCopied'));
    } catch {
      /* Sharing cancelled. */
    }
  };

  return (
    <>
      <div className="container-luxe pb-20 pt-6 md:pt-10">
        <Breadcrumbs items={crumbs} />

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-8">
              <ProductGallery images={product.images} name={name} />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div>
              {collection && (
                <Link to={ROUTES.collection(collection.slug)} className="t-caption link-line text-gold-ink">
                  {l(collection.name)}
                </Link>
              )}
              <h1 className="t-heading mt-2 text-charcoal">{name}</h1>
              <p className="t-caption mt-3 flex flex-wrap gap-x-4 gap-y-1 text-muted">
                <span>
                  {t('product.code')}: <span className="text-charcoal">{product.code}</span>
                </span>
                <span>{t(`purity.${product.purity}`)}</span>
                <span>{t(`metal.${product.metal}`)}</span>
              </p>

              <div className="mt-6 border-t border-line pt-6">
                <PriceTag product={product} size="lg" />
                <p className="mt-2 max-w-md text-[0.8125rem] leading-relaxed text-muted">
                  {product.price == null ? t('product.priceNoteGold') : t('product.priceNoteIndicative')}
                </p>
              </div>

              <div className="mt-8">
                <EnquiryActions product={product} />
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 text-[0.8125rem] text-muted">
                <p>{t('product.sizeNote')}</p>
                <button type="button" onClick={share} className="inline-flex shrink-0 items-center gap-1.5 hover:text-burgundy">
                  <Share2 className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  {t('product.share')}
                </button>
              </div>

              <div className="mt-8">
                <AccordionItem title={t('product.description')} defaultOpen>
                  <p className="text-[0.9375rem] leading-relaxed text-muted">{localize(product.description, lang)}</p>
                </AccordionItem>
                <AccordionItem title={t('product.specifications')} defaultOpen>
                  <ProductSpecs product={product} />
                </AccordionItem>
                <AccordionItem title={t('product.priceBreakdown')}>
                  <PriceBreakdown product={product} />
                </AccordionItem>
                <AccordionItem title={t('product.care')}>
                  <ul className="list-disc space-y-2 pl-5 text-[0.9375rem] leading-relaxed text-muted marker:text-antique">
                    {t('product.careItems').map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </AccordionItem>
              </div>

              {isGold && CLAIMS.bisHallmark && (
                <p className="mt-6 border-l-2 border-antique pl-4 text-[0.8125rem] leading-relaxed text-muted">{t('trust.huidText')}</p>
              )}
              {SHOW_SAMPLE_NOTICE && <p className="t-caption mt-6 text-muted">{t('common.sampleDataNotice')}</p>}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section-y border-t border-line bg-surface">
          <div className="container-luxe">
            <SectionHeading
              id="related-title"
              title={t('product.related')}
              action={category ? { label: l(category.name), to: ROUTES.category(category.slug) } : undefined}
            />
            <ProductGrid products={related} className="mt-12" />
          </div>
        </section>
      )}
    </>
  );
}
