import axios from 'axios';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Ensure the TMDB_API_KEY is set
if (!process.env.TMDB_API_KEY) {
	console.error('TMDB_API_KEY environment variable is missing');
	process.exit(1);
}

// Create an Axios instance for TMDB API
const apiClient = axios.create({
	baseURL: 'https://api.themoviedb.org/3/movie',
	headers: {
		accept: 'application/json',
		Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
	},
});

// Export the configured Axios instance
export default apiClient;
