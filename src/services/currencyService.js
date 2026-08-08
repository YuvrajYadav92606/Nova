const USD_TO_INR = 90;

export function convertToINR(price) {
  return Math.round(price * USD_TO_INR);
}

export function formatINR(price) {
  return `₹${price.toLocaleString("en-IN")}`;
}
