import { useEffect, useState } from 'react';
import { useApi } from './hooks/useApi';
import { baseUrl, randomId } from './lib/utils';
import Card1 from './components/Card1';
import List from './components/List';
import Search from './components/Search';
// 👇 si NO tienes react-icons, instala: npm install react-icons
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

function App() {
	const [location, getLocation] = useApi();
	const [scrollY, setScrollY] = useState(0);

	useEffect(() => {
		getLocation(`${baseUrl}/${randomId}`);
	}, []);

	useEffect(() => {
		const handleScroll = () => setScrollY(window.scrollY);
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const scale = Math.max(1 - scrollY / 1000, 0.6);
	const opacity = Math.max(1 - scrollY / 500, 0);

	return (
		<div className="flex flex-col min-h-screen">
			{/* Hero */}
			<div
				className="relative w-full h-screen bg-[url('/bg2.jpg')] bg-cover bg-no-repeat bg-center bg-fixed"
				style={{
					transform: `scale(${scale})`,
					opacity: opacity,
					transition: 'transform 0.1s linear, opacity 0.1s linear',
				}}
			>
				<div className="absolute inset-0 bg-black/40"></div>
				<div className="relative flex items-center justify-center h-full">
					<h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-yellow-300 to-blue-500 drop-shadow-lg tracking-widest animate-pulse">
						Rick and Morty
					</h1>
				</div>
			</div>

			{/* Search */}
			<div className="relative z-10 px-8 py-12">
				<Search
					onSearch={(locationId) => getLocation(`${baseUrl}/${locationId}`)}
				/>
			</div>

			{/* Card */}
			{location && (
				<div className="relative z-10 px-4 py-6">
					<Card1 location={location} />
				</div>
			)}

			{/* Lista */}
			<div className="relative z-10 px-4 pb-12">
				<List residents={location?.residents} />
			</div>

			{/* 🚀 Footer con redes personales */}
			<footer className="mt-auto bg-gray-900 text-white py-6">
				<div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
					<p className="text-sm text-gray-400">
						© 2025 More from Rick and Morty
					</p>
					<div className="flex gap-6 text-xl">
						{/* 👇 Cambia los enlaces por los tuyos */}
						<a
							href="https://www.facebook.com"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-blue-500 transition"
						>
							<FaFacebookF />
						</a>
						<a
							href="https://www.instagram.com"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-pink-500 transition"
						>
							<FaInstagram />
						</a>
						<a
							href="https://twitter.com"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-sky-400 transition"
						>
							<FaTwitter />
						</a>
					</div>
				</div>
			</footer>
		</div>
	);
}

export default App;
