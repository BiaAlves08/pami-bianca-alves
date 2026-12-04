const BASE_URL = 'https://api.exchangerate-api.com/v4/latest';

export async function exchangeRateApi(fromCurrency) {
  const response = await fetch(`${BASE_URL}/${fromCurrency}`);
  if (!response.ok) throw new Error('Falha na requisição');
  return response.json();
}
