# TMDB CLI Tool

A Node.js **command-line interface (CLI)** that interacts with **The Movie Database (TMDB) API** to fetch movie data directly from the terminal. The CLI uses **Commander** for command parsing and **Axios** for API communication, with authentication handled via a TMDB Bearer token.

Project from https://roadmap.sh/projects/tmdb-cli

## Prerequisites

- Node.js runtime

## Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd tmdb-cli-tool
```

2. **Install dependencies**

```bash
npm install
```

## Configuration

### Environment Variables

This project requires a TMDB API Bearer token.

Create a `.env` file in the project root:

```env
TMDB_API_KEY=your_tmdb_bearer_token
```

The token is injected into all requests via a configured Axios client.

## Running the Application

Run the CLI using Node.js:

```bash
node index.js <command> [options]
```

The available commands and options are defined using **Commander** in `index.js`.

To view all supported commands:

```bash
node index.js --help
```

## API Communication

- Requests are sent to the TMDB v3 API
- Base URL: `https://api.themoviedb.org/3/movie`
- Authentication is handled using an `Authorization: Bearer` header
- Axios is wrapped in a reusable API client module

## Notes

- A valid TMDB API token is required for all requests
- Designed as a simple, extensible CLI for exploring TMDB movie data

## License

This project is licensed under the ISC License.
