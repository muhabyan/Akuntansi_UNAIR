// Case numbers and page ranges from the seven MNU307 readings.
export const strategyTopics = {
  9: ['TheoryBridge.com', 3, 'C8-C12'],
  10: ['H&M', 4, 'C13-C23'],
  11: ['LVMH', 8, 'C57-C61'],
  12: ['Emirates', 11, 'C91-C97'],
  13: ['Samsung Electronics', 21, 'C189-C192'],
  14: ['Alibaba Group', 25, 'C230-C242'],
  15: ['Procter & Gamble', 28, 'C261-C267'],
} as const;

export type Meeting = keyof typeof strategyTopics;
