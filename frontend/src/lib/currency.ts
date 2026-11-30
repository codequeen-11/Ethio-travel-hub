import { useEffect, useState } from "react";

export type Currency = "USD" | "ETB";

export const USD_TO_ETB_RATE = 160; // 1 USD = 160 Ethiopian Birr (ETB)

const CURRENCY_STORAGE_KEY = "ethiotravel_currency";
const CURRENCY_CHANGE_EVENT = "ethiotravel_currency_change";

export function getStoredCurrency(): Currency {
  if (typeof window === "undefined") return "USD";
  const stored = localStorage.getItem(CURRENCY_STORAGE_KEY);
  return stored === "ETB" ? "ETB" : "USD";
}

export function setStoredCurrency(currency: Currency): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
  window.dispatchEvent(
    new CustomEvent(CURRENCY_CHANGE_EVENT, { detail: currency }),
  );
}

export function convertUSD(amountInUSD: number, targetCurrency: Currency): number {
  if (targetCurrency === "ETB") {
    return Math.round(amountInUSD * USD_TO_ETB_RATE);
  }
  return amountInUSD;
}

export function formatPrice(
  amountInUSD: number,
  currency: Currency = getStoredCurrency(),
): string {
  if (currency === "ETB") {
    const etbAmount = Math.round(amountInUSD * USD_TO_ETB_RATE);
    return `ብር ${etbAmount.toLocaleString()} ETB`;
  }
  return `$${amountInUSD.toLocaleString()}`;
}

export function formatAmount(amount: number, currency: Currency): string {
  if (currency === "ETB") {
    return `ብር ${amount.toLocaleString()} ETB`;
  }
  return `$${amount.toLocaleString()}`;
}

export function useCurrency(): [Currency, (newCurrency: Currency) => void] {
  const [currency, setCurrencyState] = useState<Currency>("USD");

  useEffect(() => {
    setCurrencyState(getStoredCurrency());

    const handleCurrencyChange = (e: Event) => {
      const customEvent = e as CustomEvent<Currency>;
      if (customEvent.detail) {
        setCurrencyState(customEvent.detail);
      }
    };

    window.addEventListener(CURRENCY_CHANGE_EVENT, handleCurrencyChange);
    return () => {
      window.removeEventListener(CURRENCY_CHANGE_EVENT, handleCurrencyChange);
    };
  }, []);

  const updateCurrency = (newCurrency: Currency) => {
    setCurrencyState(newCurrency);
    setStoredCurrency(newCurrency);
  };

  return [currency, updateCurrency];
}
