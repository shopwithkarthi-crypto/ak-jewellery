import { Link } from 'react-router';
import Modal from '@/components/ui/Modal';
import Img from '@/components/ui/Img';
import PriceTag from './PriceTag';
import ProductSpecs from './ProductSpecs';
import EnquiryActions from './EnquiryActions';
import { useUIStore } from '@/store/useUIStore';
import { getProductSync } from '@/services/productService';
import { getCollection } from '@/data/collections';
import { useTranslation } from '@/i18n';
import { ROUTES } from '@/constants/routes';

/** Product quick view, opened from product cards. */
export default function QuickViewModal() {
  const slug = useUIStore((s) => s.quickViewSlug);
  const close = useUIStore((s) => s.closeQuickView);
  const { t, l } = useTranslation();
  const product = slug ? getProductSync(slug) : null;
  const collection = product ? getCollection(product.collection) : null;

  return (
    <Modal open={Boolean(product)} onClose={close} title={product ? l(product.name) : ''} size="lg" bare>
      {product && (
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/5] bg-sand">
            <Img image={product.images[0]} sizes="(min-width: 768px) 28rem, 100vw" widths={[480, 720, 960]} ratio={1.25} />
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            {collection && <p className="t-caption text-gold-ink">{l(collection.name)}</p>}
            <p className="mt-1 font-display text-3xl leading-tight text-charcoal" aria-hidden="true">
              {l(product.name)}
            </p>
            <PriceTag product={product} size="lg" className="mt-4" />
            <div className="mt-6">
              <ProductSpecs product={product} compact />
            </div>
            <div className="mt-6">
              <EnquiryActions product={product} compact />
            </div>
            <Link to={ROUTES.product(product.slug)} onClick={close} className="link-line-static mt-6 self-start text-sm font-medium text-burgundy">
              {t('common.viewDetails')}
            </Link>
          </div>
        </div>
      )}
    </Modal>
  );
}
