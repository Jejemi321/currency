import useCurrenciesList from "../hooks/useCurrenciesList";
import { motion } from "framer-motion";

function CurrencyList() {
	const currencies = useCurrenciesList();
	const sortedCurrencies = Object.entries(currencies).sort(([aCode], [bCode]) =>
		aCode.localeCompare(bCode)
	);

	return (
		<div className='p-6'>
			<h2 className='text-4xl mb-6 text-center font-bold'>Currency List</h2>
			<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
				{sortedCurrencies.map(([code, name]) => (
					<motion.div
						key={code}
						className='p-3 bg-foreground  shadow-md rounded-lg text-center hover:scale-105 transition-transform cursor-pointer'
						whileHover={{ scale: 1.02 }}>
						<div className='text-xl font-semibold text-background'>{code}</div>
						<div className='text-sm text-background/50'>{name}</div>
					</motion.div>
				))}
			</div>
		</div>
	);
}

export default CurrencyList;
