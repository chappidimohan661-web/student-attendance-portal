# Student Attendance Portal

A responsive and interactive Student Attendance Portal built with HTML5, CSS3, Vanilla JavaScript, Vite, and Vitest.

## Day 22 - Task 1: Asynchronous Fetch Operations

This task adds asynchronous API fetching to the Student Attendance Portal.

The application consumes the public Rick and Morty API and uses the returned character data to generate a large attendance dataset.

## Features

- Asynchronous Fetch API integration
- Public Rick and Morty API
- 50,000 attendance records
- 15 attendance days
- Real-time student search
- Attendance status filtering
- Attendance day filtering
- Dynamic attendance cards
- Dynamic dashboard statistics
- Loading state
- API error handling
- Empty API response handling
- Safe search input handling
- Performance timing using `performance.now()`
- Responsive design
- Automated Vitest tests
- Production build verification
- GitHub Actions CI support

## Dataset

The application is configured to generate:

- Total Records: 50,000
- Attendance Days: 15
- API Source: Rick and Morty Character API
- Records are generated from API results
- The application displays the first 100 matching records for performance

The API response is reused cyclically to create the required 50,000-record dataset.

## Performance

The application measures API and dataset processing performance using the browser Performance API.

Example development results:

- API fetch: approximately 468 ms
- 50,000 records generated: approximately 18 ms
- 50,000 records filtered: approximately 7 ms

Actual timings may vary depending on network speed, browser, system performance, and API availability.

## API Configuration

Application settings are kept outside the JavaScript source using environment variables.

Create a `.env` file in the project root:

```env
VITE_API_URL=https://rickandmortyapi.com/api/character
VITE_TOTAL_RECORDS=50000
VITE_TOTAL_DAYS=15
Security
- API configuration is kept outside application logic.
- User search input is converted to safe text before filtering.
- Attendance cards use textContent instead of unsafe HTML injection.
- No passwords, API keys, or private credentials are stored in the project.
- External API failures are handled without exposing sensitive information.
Error Handling
The application handles:
- Failed API requests
- Non-success HTTP responses
- Empty API responses
- Invalid or missing API result data
- Loading states
- No matching attendance records
Edge Cases Tested
The test suite checks:
- Exactly 50,000 records are generated
- Student IDs are generated correctly
- Attendance days remain within the configured range
- Only Present and Absent statuses are generated
- Empty API results throw an error
- Missing API results are handled safely
- API records can be reused for large datasets
- Generated records maintain the expected structure
Testing
Run the automated tests:
npm test

Run the production build:
npm run build

Run the development server:
npm run dev

Production-Ready One-Command Workflow
Install dependencies:
npm ci

Run tests and build:
npm test && npm run build

GitHub Actions
GitHub Actions automatically runs:
1. Dependency installation
2. Vitest tests
3. Production build
The workflow runs on pushes and pull requests targeting the main branch.
Project Structure
student-attendance-portal/
│
├── .github/
│   └── workflows/
│       └── tests.yml
│
├── public/
│
├── src/
│   ├── main.js
│   └── style.css
│
├── tests/
│   └── accessibility.test.js
│
├── .env
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md

Technology Stack
- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API
- Vite
- Vitest
- Git
- GitHub
- GitHub Actions
Design Notes
The application separates data fetching, dataset generation, filtering, rendering, and dashboard updates into dedicated functions.

Only a limited number of matching records are rendered at a time to keep the user interface responsive even when processing 50,000 records.
Trade-offs
Rick and Morty API
The public API is used because it provides a freely accessible external data source for demonstrating asynchronous Fetch operations.
Large Dataset
The application generates 50,000 local attendance records from the API response rather than requesting 50,000 records directly from the API.

This demonstrates large dataset processing while avoiding unnecessary API requests.
Display Limit
Only the first 100 matching records are rendered to the page.

This prevents the browser from creating thousands of DOM elements at once.
External API Dependency
The application depends on an external public API. If the API is unavailable, the application displays an error state instead of crashing.
Day 22 Result
Day 22 Task 1 successfully demonstrates:
- Asynchronous API fetching
- Large dataset generation
- 50,000-record processing
- Performance measurement
- Real-time filtering
- Error handling
- Edge-case testing
- Security checks
- Environment-based configuration
- Automated testing
- Production build validation
Author
Chappidi Mohan

B.Tech CSE - AI