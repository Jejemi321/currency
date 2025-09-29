import { useEffect, useState } from "react";

function useCurrenciesList() {
	const [currencies, setCurrencies] = useState<{ [key: string]: string }>({});

	useEffect(() => {
		async function fetchCurrencies() {
			try {
				const res = await fetch(`https://api.frankfurter.dev/v1/currencies`);
				const data = await res.json();
				setCurrencies(data);
			} catch (error) {
				console.error("Failed to fetch currencies:", error);
			}
		}
		fetchCurrencies();
	}, []);
	return currencies;
}

export default useCurrenciesList;
