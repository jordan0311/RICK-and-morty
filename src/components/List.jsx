import { useState } from 'react';
import Item from './Item';

function List({ residents }) {
	// 👉 Número de residentes por página
	const itemsPerPage = 6;
	const [currentPage, setCurrentPage] = useState(1);

	// 👉 Calcular cuántas páginas hay
	const totalPages = Math.ceil((residents?.length || 0) / itemsPerPage);

	// 👉 Sacar los residentes que se deben mostrar en la página actual
	const startIndex = (currentPage - 1) * itemsPerPage;
	const endIndex = startIndex + itemsPerPage;
	const currentResidents = residents?.slice(startIndex, endIndex);

	if (!residents || residents.length === 0) {
		return (
			<p className="text-center text-gray-400 text-lg">
				No hay residentes en esta ubicación 🚫
			</p>
		);
	}

	return (
		<div className="flex flex-col items-center gap-8">
			{/* 👇 Grid de residentes */}
			<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
				{currentResidents.map((url) => (
					<Item key={url} url={url} />
				))}
			</div>

			{/* 👇 Controles de paginación */}
			<div className="flex items-center gap-4">
				<button
					onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
					disabled={currentPage === 1}
					className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50 hover:bg-indigo-500 transition"
				>
					⬅ Anterior
				</button>

				<span className="text-gray-200 font-semibold">
					Página {currentPage} de {totalPages}
				</span>

				<button
					onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
					disabled={currentPage === totalPages}
					className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50 hover:bg-indigo-500 transition"
				>
					Siguiente ➡
				</button>
			</div>
		</div>
	);
}

export default List;
