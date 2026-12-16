import { useState } from 'react';
import { ProductItem } from '../data/catalog';

interface ProductVisualProps {
  product: ProductItem;
  className?: string;
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (product.comboImages && product.comboImages.length === 2 && !imgError) {
    return (
      <div
        className={`relative w-full h-full bg-[#F2ECE1] overflow-hidden grid grid-cols-2 gap-1.5 p-2 ${className}`}
      >
        {product.comboImages.map((src, idx) => (
          <div key={src + idx} className="relative w-full h-full overflow-hidden rounded-md bg-[#FAF8F4]">
            <img
              src={src}
              alt={`${product.name} jar ${idx + 1}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    );
  }

  if (product.comboImages && product.comboImages.length >= 4 && !imgError) {
    const displayed = product.comboImages.slice(0, 4);
    return (
      <div
        className={`relative w-full h-full bg-[#F2ECE1] overflow-hidden grid grid-cols-2 grid-rows-2 gap-1 p-2 ${className}`}
      >
        {displayed.map((src, idx) => (
          <div key={src + idx} className="relative w-full h-full overflow-hidden rounded-md bg-[#FAF8F4]">
            <img
              src={src}
              alt={`${product.name} jar ${idx + 1}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    );
  }

  if (imgError) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#F2ECE1] to-[#E6DEC8] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <img
          src="/assets/aistudio/insta_logo_15f63c0f.png"
          alt="THE VEDORA crest"
          referrerPolicy="no-referrer"
          className="w-16 h-16 object-contain mb-3"
        />
        <span className="font-display text-xl font-semibold text-[#1C1817]">
          {product.name}
        </span>
        <span className="text-xs text-[#655B56] mt-1">{product.weightLabel}</span>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full bg-[#F2ECE1] overflow-hidden ${className}`}>
      <img
        src={product.imageUrl}
        alt={`THE VEDORA ${product.name} ${product.weightLabel}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
