import { useEffect } from 'react';
import { useApi } from '../hooks/useApi';

function Item({ url }) {
	const [resident, getResident, error, loading] = useApi();

	useEffect(() => {
		getResident(url);
	}, [url]);

	if (!resident)
		return (
			<p className="text-sky-400 font-bold text-lg tracking-wide">
				...Cargando
				<span className="animate-bounce">.</span>
				<span className="animate-bounce delay-150">.</span>
				<span className="animate-bounce delay-300">.</span>
			</p>
		);

	return (
		<div
			className="relative w-full max-w-xs sm:max-w-sm md:max-w-md 
			rounded-2xl overflow-hidden border border-purple-500/30 
			bg-gradient-to-tr from-indigo-900 via-purple-900 to-black 
			shadow-lg group transition-transform duration-500 hover:scale-105"
		>
			{/* Imagen */}
			<img
				src={resident.image}
				alt={resident.name}
				className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
			/>

			{/* Overlay con blur y glass effect */}
			<div
				className="absolute inset-0 bg-black/70 backdrop-blur-md text-white 
				p-6 flex flex-col justify-center items-center text-center 
				opacity-0 group-hover:opacity-100 
				transition-all duration-500"
			>
				<h2 className="text-2xl font-extrabold text-purple-300 mb-4 drop-shadow-lg">
					{resident.name}
				</h2>
				<ul className="space-y-2 text-sm sm:text-base text-indigo-200">
					<li>
						<span className="font-semibold text-purple-400">Species:</span>{' '}
						{resident.species}
					</li>
					<li>
						<span className="font-semibold text-purple-400">Origin:</span>{' '}
						{resident.origin.name}
					</li>
					<li>
						<span className="font-semibold text-purple-400">Gender:</span>{' '}
						{resident.gender}
					</li>
					<li>
						<span className="font-semibold text-purple-400">Episodes:</span>{' '}
						{resident.episode.length}{' '}
						{resident.episode.length === 1 ? 'episode' : 'episodes'}
					</li>
					<li>
						<span className="font-semibold text-purple-400">Status:</span>{' '}
						<span
							className={
								resident.status === 'Alive'
									? 'text-green-400'
									: resident.status === 'Dead'
									? 'text-red-400'
									: 'text-gray-300'
							}
						>
							{resident.status}
						</span>
					</li>
				</ul>
			</div>
		</div>
	);
}

export default Item;
