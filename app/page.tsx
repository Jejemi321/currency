"use client";

import CurrencyList from "@/shared/components/CurrencyList";
import useCurrenciesList from "@/shared/hooks/useCurrenciesList";
import { useEffect, useState } from "react";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
	const [FromValue, setFromValue] = useState<number>(1);
	const [ToValue, setToValue] = useState<number>(0);
	const [FromCurrency, setFromCurrency] = useState<string>("PLN");
	const [ToCurrency, setToCurrency] = useState<string>("EUR");
	const CurrencyOpt = useCurrenciesList();

	function Swipe() {
		const a = FromValue;
		setFromValue(ToValue);
		setToValue(a);
		const b = FromCurrency;
		setFromCurrency(ToCurrency);
		setToCurrency(b);
	}

	useEffect(() => {
		async function Data() {
			fetch(
				`https://api.frankfurter.dev/v1/latest?base=${FromCurrency}&symbols=${ToCurrency}`
			)
				.then(resp => resp.json())
				.then(data => {
					const convertedAmount = (FromValue * data.rates[ToCurrency]).toFixed(
						2
					);
					setToValue(Number(convertedAmount));
				});
		}
		Data();
	}, [FromCurrency, FromValue, ToCurrency]);

	return (
		<div className='min-h-screen flex flex-col items-center justify-start py-16 gap-10 px-4'>
			<h1 className='text-3xl sm:text-4xl font-bold text-center text-foreground'>
				Exchange Currency
			</h1>

			<div className='max-w-lg w-full bg-foreground m-2 rounded-3xl shadow-xl p-4 flex flex-col gap-6'>
				{/* Wynik */}
				<AnimatePresence mode='wait'>
					<motion.div
						key={ToValue}
						initial={{ opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: 10 }}
						transition={{ duration: 0.3 }}
						className='text-center text-lg sm:text-xl font-semibold text-background'>
						{FromValue.toLocaleString()} {FromCurrency} →{" "}
						{ToValue.toLocaleString()} {ToCurrency}
					</motion.div>
				</AnimatePresence>

				{/* Inputy */}
				<div className='flex flex-col sm:flex-row items-center sm:justify-between gap-4 w-full'>
					{/* From */}
					<div className='flex flex-1 shadow-md rounded-2xl overflow-hidden border text-background border-gray-200 w-full sm:w-auto'>
						<input
							type='tel'
							className='px-4 py-2 flex-1 focus:outline-none w-45 sm:w-full'
							value={FromValue}
							onChange={e => setFromValue(Number(e.target.value))}
						/>
						<select
							className='px-4 py-2 border-l border-gray-200 bg-white focus:outline-none appearance-none cursor-pointer'
							value={FromCurrency}
							onChange={e => setFromCurrency(e.target.value)}>
							{Object.keys(CurrencyOpt).map(code => (
								<option value={code} key={code}>
									{code}
								</option>
							))}
						</select>
					</div>

					{/* Swap */}
					<motion.div
						onClick={Swipe}
						whileTap={{ rotate: 360 }}
						className='cursor-pointer p-3 rounded-full bg-background hover:opacity-90 transition self-center'>
						<FaArrowRightArrowLeft size={24} className='text-foreground' />
					</motion.div>

					{/* To */}
					<div className='flex flex-1 shadow-md rounded-2xl overflow-hidden border border-gray-200 text-background w-full sm:w-auto'>
						<div className='px-4 py-2 flex-1 w-47 sm:w-full'>
							{ToValue.toLocaleString()}
						</div>
						<select
							className='px-4 py-2 border-l border-gray-200 bg-white focus:outline-none appearance-none cursor-pointer'
							value={ToCurrency}
							onChange={e => setToCurrency(e.target.value)}>
							{Object.keys(CurrencyOpt).map(code => (
								<option value={code} key={code}>
									{code}
								</option>
							))}
						</select>
					</div>
				</div>
			</div>

			{/* Lista walut */}
			<div className='w-full max-w-lg px-2 sm:px-0'>
				<CurrencyList />
			</div>
		</div>
	);
}
