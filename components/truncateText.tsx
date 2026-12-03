export const TurnCateText = (text: string, length: number = 50) => {
  return text.length > length ? text.slice(0, length) + "..." : text;
};
