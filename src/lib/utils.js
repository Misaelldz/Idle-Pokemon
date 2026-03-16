export const formatNumber = (n) => {
  if (n >= 1e12) return (n / 1e12).toFixed(1) + "T";
  if (n >= 1e9)  return (n / 1e9).toFixed(1)  + "B";
  if (n >= 1e6)  return (n / 1e6).toFixed(1)  + "M";
  if (n >= 1e3)  return (n / 1e3).toFixed(1)  + "K";
  return Math.floor(n).toString();
};

export const formatRate = (n) => {
  if (n >= 1000) return formatNumber(n) + "/s";
  return n.toFixed(1) + "/s";
};

export const xpForLevel = (level) => Math.floor(50 * Math.pow(level, 1.5));
