// TODO: replace all the mock wallet figures with real values from the API
export const WALLET_BALANCE = 5400;
export const WALLET = { visits: 12000, commissionRate: 10, commission: 1200, net: 10800 };
export const LAST_TRANSFER = { amount: 5400, date: "١ نوفمبر ٢٠٢٦", account: "٠٨٤١" };

// Verified bank accounts, registered under the doctor's own name
export const BANK_ACCOUNTS = [
  { id: "acc-0841", last4: "0841" },
  { id: "acc-3375", last4: "3375" },
];

export type TransferStatus = "completed" | "review";

export interface TransferRecord {
  id: string;
  date: string;
  amount: number;
  last4: string;
  status: TransferStatus;
}

// Withdrawal history shown on the wallet page (newest first).
export const TRANSFERS: TransferRecord[] = [
  { id: "tr-1024", date: "١ نوفمبر ٢٠٢٦", amount: 5400, last4: "0841", status: "completed" },
  { id: "tr-1019", date: "١٥ أكتوبر ٢٠٢٦", amount: 3200, last4: "3375", status: "completed" },
  { id: "tr-1013", date: "١ أكتوبر ٢٠٢٦", amount: 2750, last4: "0841", status: "review" },
  { id: "tr-1008", date: "١٧ سبتمبر ٢٠٢٦", amount: 4100, last4: "0841", status: "completed" },
  { id: "tr-1002", date: "٣ سبتمبر ٢٠٢٦", amount: 1800, last4: "3375", status: "review" },
];

// Arabic-Indic digits with a plain "," separator: the Arabic thousands mark renders poorly at small sizes.
export const money = (n: number) => `${n.toLocaleString("en-US").replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)])} ر.س`;