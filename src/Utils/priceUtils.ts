// utils/priceUtils.ts
export function roundToNearest10(num: number): number {
    if(num < 10) return num;
    return Math.round(num / 10) * 10;
  }
  