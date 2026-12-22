export function calculateDiscountedPrice(basePriceStr) {
  if (!basePriceStr || typeof basePriceStr !== 'string') {
    return { original: basePriceStr || '', discounted: basePriceStr || '' };
  }

  const cleanStr = basePriceStr.replace('€', '').trim().replace(',', '.');
  const basePrice = parseFloat(cleanStr);

  if (isNaN(basePrice)) {
    return { original: basePriceStr, discounted: basePriceStr };
  }

  const discounted = basePrice * 1.10 * 0.50;

  const formattedDiscounted = discounted.toFixed(2).replace('.', ',') + '€';

  return {
    original: basePriceStr,
    discounted: formattedDiscounted
  };
}

