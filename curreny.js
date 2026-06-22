export default function convert(amount, rate){
    return amount * rate
}

export const SUPPORTED_CURRENCIES = ["NGN", "USD", "EUR", "BTC", "SOL", "JPY"]