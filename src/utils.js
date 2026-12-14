const RATE = 1300 // demo rate: 1 USD = 1,300 RWF

export const formatRWF = (usd) => `RWF ${Math.round(usd * RATE).toLocaleString("en-US")}`
