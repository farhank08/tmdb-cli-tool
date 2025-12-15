import { Command } from 'commander';
import apiClient from './apiClient.js';

// Movie type to endpoint mapping
const movieTypeToEndpoint = {
	playing: 'now_playing',
	popular: 'popular',
	top: 'top_rated',
	upcoming: 'upcoming',
};

// Initialize the command-line interface
const program = new Command();

program.name('movie-cli').description('CLI to fetch movie details from TMDB').version('1.0.0');

program
	.description('Fetch a list of movies from TMDB')
	.option('-t, --type <type>', 'Type of movie list to fetch (playing, popular, top, upcoming)')
	.option('-p, --page <number>', 'Page number for pagination', '1')
	.action(async (options) => {
		// Destructure options with default page number
		const { type, page } = options;

		// Map movie type to endpoint
		const endpoint = movieTypeToEndpoint[type];
		if (!endpoint) {
			console.error('Error: Invalid movie type. Valid types are playing, popular, top, upcoming.');
			process.exit(1);
		}

		// Validate page number
		const pageNumber = Number(page);
		if (!Number.isInteger(pageNumber) || pageNumber < 1) {
			console.error('Error: Page number must be a positive integer.');
			process.exit(1);
		}

		try {
			// Fetch movies from the API
			const response = await apiClient.get(`/${endpoint}`, {
				params: {
					language: 'en-US',
					page: pageNumber,
				},
			});

			// Extract movie data from response
			const movies = response.data.results;

			// Get total pages for display
			const totalPages = response.data.total_pages;

			// Display movie details
			console.log(
				`\nMovies - ${
					type.charAt(0).toUpperCase() + type.slice(1)
				} (Page ${pageNumber}/${totalPages}):\n`
			);

			// Check if there are movies to display
			if (movies.length === 0) {
				console.log('No movies found for the specified type and page.');
				return;
			}

			movies.forEach((movie, index) => {
				console.log(`${index + 1}. Title: ${movie.title}`);
				console.log(`   Release Date: ${movie.release_date}`);
				console.log(`   Rating: ${movie.vote_average}`);
				console.log(`   Language: ${movie.original_language}`);
				console.log(`   Overview: ${movie.overview}\n`);
			});
		} catch (error) {
			if (error.response.status === 401) {
				console.error('Error: Unauthorized. Please check your TMDB_API_KEY.');
			}

			if (error.response.status === 404) {
				console.error('Error: Resource not found. Please check the movie type and page number.');
			}

			if (error.response.status === 429) {
				console.error('Error: Rate limit exceeded. Please try again later.');
			}

			// Handle API errors
			switch (error.response.status) {
				case 400:
					console.error('Error: Bad Request. Please check your parameters.');
					break;
				case 401:
					console.error('Error: Unauthorized. Please check your TMDB_API_KEY.');
					break;
				case 404:
					console.error('Error: Resource not found. Please check the movie type and page number.');
					break;
				case 429:
					console.error('Error: Rate limit exceeded. Please try again later.');
					break;
				default:
					console.error('Error fetching movies:', error.message);
					break;
			}

			// Exit on error
			process.exit(1);
		}
	});

// Parse command-line arguments
program.parse(process.argv);
