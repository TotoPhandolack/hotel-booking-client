// Helper function to format number with commas
export const formatPrice = (price: number): string => {
  return Number(price).toLocaleString("en-US");
};

export default formatPrice;
