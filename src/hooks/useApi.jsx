import { use, useState } from 'react';
import axios from 'axios';

axios;

export const useApi = () => {
	const [data, setData] = useState(null);
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(false);

	const fetchData = async (url) => {
		setLoading(true);
		setError(null);
		try {
			const res = await axios.get(url);

			setData(res.data);
		} catch (error) {
			setError(error.message || 'something went wrong');
		} finally {
			setLoading(false);
		}
	};
	return [data, fetchData, error, loading];
};
