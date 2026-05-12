import { BASE_URL } from '../constant/globalUrl';

export const fetchCountryList = async () => {
  const res = await fetch(
    `${BASE_URL}/all?fields=cca3,flags,name,capital,population,area,languages,currencies,region`,
  );
  if (!res.ok) throw new Error('Failed to fetch country list');

  const data = await res.json();
  return data || [];
};

export const fetchCountryDetail = async (countryCode: string) => {
  const res = await fetch(`${BASE_URL}/alpha/${countryCode}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch country detail for: ${countryCode}`);
  }

  const data = await res.json();
  return data || [];
};
