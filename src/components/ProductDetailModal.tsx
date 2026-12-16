import { Flame, Minus, Plus, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DIETARY_PROMISES, ProductItem } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (product: ProductItem, qty: number, openDrawer?: boolean) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'nutrition'>('overview');

  useEffect(() => {
    setQty(1);
    setActiveTab('overview');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const savingsPerUnit = product.mrpInr - product.offerPriceInr;
  const totalOffer = product.offerPriceInr * qty;
  const totalSavings = savingsPerUnit * qty;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1817]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto vedora-silk-bg border border-[#C59B43]/40 rounded-2xl shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FFFCF7]/95 border border-[#C59B43]/35 flex items-center justify-center text-[#1F1412] hover:bg-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5C0A14]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Studio Jar Visual */}
        <div className="lg:col-span-6 vedora-sandstone-bg p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#C59B43]/25">
          <div className="aspect-[4/3] w-full rounded-t-[72px] rounded-b-xl overflow-hidden shadow-sm border border-[#C59B43]/35">
            <ProductVisual product={product} />
          </div>

          <div className="mt-6 pt-5 border-t border-[#1C1817]/10">
            <p className="text-xs font-medium text-[#655B56] mb-2">
              The Vedora Quality Standard
            </p>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#1C1817]">
              {DIETARY_PROMISES.map((promise, idx) => (
                <span key={promise} className="inline-flex items-center gap-2.5">
                  <span>{promise}</span>
                  {idx < DIETARY_PROMISES.length - 1 && (
                    <span aria-hidden="true" className="text-[#B68D40]">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#6B0F1A]">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{product.weightLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.roastingMethod}</span>
            </div>

            <h2
              id="pdp-title"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1817] mt-2 leading-tight"
            >
              {product.name}
            </h2>
            <p className="text-sm text-[#655B56] mt-1">{product.subtitle}</p>

            {/* Pricing Row */}
            <div className="mt-5 pb-5 border-b border-[#1C1817]/10 flex items-baseline gap-3">
              <span className="text-3xl font-semibold text-[#1C1817] tabular-nums">
                ₹{product.offerPriceInr}
              </span>
              <span className="text-base text-[#655B56] line-through tabular-nums">
                ₹{product.mrpInr}
              </span>
              <span className="text-xs font-semibold text-[#1F512E] tabular-nums">
                Save ₹{savingsPerUnit} ({Math.round((savingsPerUnit / product.mrpInr) * 100)}% Off)
              </span>
            </div>

            {/* Segmented Tab Switcher */}
            <div className="mt-5 inline-flex items-center gap-1 p-1 bg-[#F2ECE1] rounded-lg">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'overview'
                    ? 'bg-white text-[#1C1817] shadow-sm'
                    : 'text-[#655B56] hover:text-[#1C1817]'
                }`}
              >
                Overview & Ingredients
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('nutrition')}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'nutrition'
                    ? 'bg-white text-[#1C1817] shadow-sm'
                    : 'text-[#655B56] hover:text-[#1C1817]'
                }`}
              >
                Nutrition Facts ({product.weightLabel})
              </button>
            </div>

            {activeTab === 'overview' ? (
              <div className="mt-4 space-y-4 text-sm text-[#1C1817]">
                <p className="leading-relaxed text-[#655B56]">{product.shortDescription}</p>

                <div className="grid grid-cols-2 gap-4 py-3 border-y border-[#1C1817]/10">
                  <div>
                    <span className="block text-xs text-[#655B56]">Spice Intensity</span>
                    <div className="mt-1 flex items-center gap-1" aria-label={`Spice level ${product.spiceLevel} out of 5`}>
                      {[1, 2, 3, 4, 5].map((level) => (
                        <Flame
                          key={level}
                          className={`w-3.5 h-3.5 ${
                            level <= product.spiceLevel
                              ? 'text-[#6B0F1A] fill-[#6B0F1A]'
                              : 'text-[#1C1817]/20'
                          }`}
                        />
                      ))}
                      <span className="ml-1.5 text-xs font-medium tabular-nums">
                        {product.spiceLevel}/5
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="block text-xs text-[#655B56]">Texture & Pack</span>
                    <span className="mt-1 block text-xs font-medium text-[#1C1817]">
                      {product.crunchProfile} · {product.shelfLife}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#1C1817] mb-1">
                    Tasting Notes
                  </span>
                  <p className="text-xs leading-relaxed text-[#655B56]">
                    {product.tastingNotes}
                  </p>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#1C1817] mb-1">
                    Clean Ingredients
                  </span>
                  <p className="text-xs leading-relaxed text-[#655B56]">
                    {product.ingredients}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <div className="border border-[#1C1817]/10 rounded-xl overflow-hidden bg-white">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F2ECE1] text-[#1C1817]">
                      <tr>
                        <th className="py-2.5 px-3 font-semibold">Nutrient</th>
                        <th className="py-2.5 px-3 font-semibold tabular-nums">Per 30g Serve</th>
                        <th className="py-2.5 px-3 font-semibold tabular-nums">Full {product.weightLabel}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1C1817]/10">
                      {product.nutrition.map((row) => (
                        <tr key={row.label}>
                          <td className="py-2.5 px-3 text-[#1C1817] font-medium">{row.label}</td>
                          <td className="py-2.5 px-3 text-[#655B56] tabular-nums">{row.per30gServe}</td>
                          <td className="py-2.5 px-3 text-[#1C1817] font-medium tabular-nums">{row.per80gJar}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-[#655B56] mt-2.5">
                  100% Roasted in cold-pressed olive oil · Zero trans fat · Packed fresh in airtight jars.
                </p>
              </div>
            )}
          </div>

          {/* Quantity & Buy Actions */}
          <div className="pt-4 border-t border-[#1C1817]/10 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center border border-[#1C1817]/20 rounded-lg bg-white">
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#1C1817] hover:bg-[#F2ECE1] rounded-l-lg transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.min(20, prev + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-10 flex items-center justify-center text-[#1C1817] hover:bg-[#F2ECE1] rounded-r-lg transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="text-right">
                <span className="block text-sm font-semibold text-[#1C1817] tabular-nums">
                  Total ₹{totalOffer}
                </span>
                <span className="block text-xs text-[#1F512E] tabular-nums">
                  You save ₹{totalSavings}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, qty, false);
                  onClose();
                }}
                className="w-full py-3 px-4 border border-[#5C0A14] text-[#5C0A14] bg-[#FFFCF7] text-sm font-semibold rounded-lg hover:bg-[#5C0A14]/5 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, qty, true);
                  onClose();
                }}
                className="w-full py-3 px-4 bg-[#5C0A14] text-[#FAF6EC] border border-[#C59B43]/40 text-sm font-semibold rounded-lg hover:bg-[#43060E] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                Buy Now · ₹{totalOffer}
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-[#655B56] pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1F512E]" />
              <span>Free Pan-India delivery on orders ₹499+ · UPI, Cards & COD accepted</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
