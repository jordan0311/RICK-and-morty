import React from 'react';

function Card1({ location }) {
	return (
		<div className="max-w-3xl w-full mx-auto px-6 transition-transform hover:scale-105">
			<div
				className="relative bg-gradient-to-r from-indigo-700/30 via-purple-700/30 to-blue-700/30
				rounded-2xl text-white border border-purple-400/40 
				p-8 backdrop-blur-lg overflow-hidden
				transition-all duration-300 hover:border-purple-300 hover:shadow-[0_0_25px_rgba(140,0,255,0.6)]"
			>
				{/* Efecto glow animado en el fondo */}
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(180,0,255,0.15),transparent)] animate-pulse"></div>
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(0,140,255,0.15),transparent)] animate-pulse"></div>

				{/* Contenido */}
				<h1 className="text-4xl font-extrabold text-center mb-6 text-purple-300 drop-shadow-[0_0_12px_#9d4edd]">
					{location.name}
				</h1>

				<div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center relative z-10">
					<div className="bg-black/40 border border-purple-400/30 rounded-lg p-4 shadow-md hover:bg-purple-900/30 transition">
						<p className="text-sm uppercase tracking-wider text-purple-300">
							Type
						</p>
						<p className="text-lg font-semibold">{location.type}</p>
					</div>
					<div className="bg-black/40 border border-indigo-400/30 rounded-lg p-4 shadow-md hover:bg-indigo-900/30 transition">
						<p className="text-sm uppercase tracking-wider text-indigo-300">
							Dimension
						</p>
						<p className="text-lg font-semibold">
							{location.dimension || 'Unknown'}
						</p>
					</div>
					<div className="bg-black/40 border border-blue-400/30 rounded-lg p-4 shadow-md hover:bg-blue-900/30 transition">
						<p className="text-sm uppercase tracking-wider text-blue-300">
							Residents
						</p>
						<p className="text-lg font-semibold">
							{location.residents.length}{' '}
							{location.residents.length === 1 ? 'Resident' : 'Residents'}
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Card1;
