// TODO: replace all the mock wallet figures with real values from the API
export const WALLET_BALANCE = 5400;
export const WALLET = { visits: 12000, commissionRate: 10, commission: 1200, net: 10800 };
export const LAST_TRANSFER = { amount: 5400, date: "١ نوفمبر ٢٠٢٦", account: "٠٨٤١" };

// Verified bank accounts, registered under the doctor's own name
export const BANK_ACCOUNTS = [
  { id: "acc-0841", last4: "0841" },
  { id: "acc-3375", last4: "3375" },
];

// Arabic-Indic digits with a plain "," separator: the Arabic thousands mark renders poorly at small sizes.
export const money = (n: number) => `${n.toLocaleString("en-US").replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)])} ر.س`;