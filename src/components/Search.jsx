import React, { useEffect, useRef, useState } from 'react';
import { useApi } from '../hooks/useApi';
import { baseUrl } from '../lib/utils';

function Search({ onSearch }) {
	const [locations, getLocations] = useApi();
	const [errors, setErrors] = useState('');
	const inputRef = useRef(null);

	useEffect(() => {
		// Trae los 126 locations
		getLocations(
			`${baseUrl}/${Array.from({ length: 126 }, (_, i) => i + 1).join(',')}`,
		);
	}, []);

	const handleSearch = () => {
		const value = inputRef.current.value.trim();

		if (!value) {
			setErrors('Please enter a location name or ID.');
			return;
		}

		// Caso 1: El usuario escribió un número (id directo)
		const numValue = Number(value);
		if (!Number.isNaN(numValue)) {
			if (numValue < 1 || numValue > 126) {
				setErrors('Number must be between 1 and 126.');
				return;
			}
			setErrors('');
			onSearch(numValue);
			return;
		}

		// Caso 2: El usuario escribió o seleccionó un nombre
		const location = locations.find(
			(loc) => loc.name.toLowerCase() === value.toLowerCase(),
		);

		if (!location) {
			setErrors('Location not found.');
			return;
		}

		setErrors('');
		onSearch(location.id);
	};

	if (!locations) return null;

	return (
		<div className="p-3">
			<div className="flex justify-center gap-3">
				{/* Input independiente */}
				<input
					type="text"
					list="locations"
					ref={inputRef}
					className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 
				         border border-purple-500/40 
				         text-white placeholder-purple-300 
				         rounded-xl 
				         max-w-2xl min-w-2xs py-2 px-4 
				         focus:outline-none focus:ring-2 focus:ring-purple-500"
					placeholder="Search for a location"
				/>
				<datalist id="locations">
					{locations.map((location) => (
						<option key={location.id} value={location.name}>
							{location.name}
						</option>
					))}
				</datalist>

				{/* Botón independiente */}
				<button
					onClick={handleSearch}
					type="button"
					className="bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 
				           hover:from-blue-400 hover:via-purple-400 hover:to-indigo-500 
				           text-white font-extrabold 
				           py-2 px-6 
				           rounded-xl 
				           transition-all duration-300"
				>
					🌌 Search
				</button>
			</div>

			{errors && (
				<p className="mt-2 text-center text-sm text-blue-400">{errors}</p>
			)}
		</div>
	);
}

export default Search;
