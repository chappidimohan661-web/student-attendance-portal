# Student Attendance Portal

A responsive and interactive Student Attendance Portal built with HTML5, CSS3, Vanilla JavaScript, Vite, and Vitest.

## Day 22 - Task 2: Aesthetic CSS Micro-effects

This task extends the Student Attendance Portal with aesthetic CSS micro-effects and improved user interactions.

The application continues to consume the public Rick and Morty API and process a large attendance dataset of 50,000 records.

New Day 22 Task 2 improvements include:

- Subtle loading animations
- Custom toast notification panels
- Attendance card entrance animations
- Button hover and press effects
- Dashboard card hover effects
- Input and select focus effects
- Navigation hover effects
- Smooth filtering interactions
- Reduced-motion accessibility support
- 50,000-record performance measurement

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
- Animated loading state
- Custom toast notifications
- Attendance card micro-interactions
- Dashboard card hover effects
- Button hover and active effects
- Smooth input focus effects
- Responsive design
- Reduced-motion accessibility support
- API error handling
- Empty API response handling
- Safe search input handling
- Input length validation
- Filter value validation
- Performance timing using `performance.now()`
- Automated Vitest tests
- Production build verification
- GitHub Actions CI support

## Day 22 Task 2 Micro-effects

The application uses subtle animations to improve the user experience without affecting the core functionality.

### Loading Transition

While the external API and attendance dataset are loading, the application displays:

- Animated loading spinner
- Loading message
- Accessible loading region
- Toast notification

### Toast Notifications

Custom toast panels are used for:

- Successful data loading
- Loading information
- API errors
- Search input validation
- Attendance report generation

Toast panels include:

- Entrance animation
- Exit animation
- Close button
- Accessible live region
- Success, error, and information states

### Attendance Card Effects

Attendance cards include:

- Fade and slide entrance animation
- Hover elevation
- Border transition
- Smooth transform
- Status badge interaction

### Dashboard Effects

Dashboard cards include:

- Hover elevation
- Shadow transition
- Accent indicator animation
- Smooth movement

### Controls

Search fields and dropdown controls include:

- Hover border effects
- Focus outline
- Focus shadow
- Smooth transitions

### Accessibility

The application respects the user's reduced-motion preference using:

```css
@media (prefers-reduced-motion: reduce)
Dataset
The application is configured to generate:
- Total Records: 50,000
- Attendance Days: 15
- API Source: Rick and Morty Character API
- Display Limit: 100 matching records
- Dataset Generation: Local processing from API results
The API response is reused cyclically to create the required 50,000-record dataset.

This allows the application to demonstrate large dataset processing without sending unnecessary requests to the external API.
Performance
Performance is measured using the browser Performance API and performance.now().
Actual Development Results
The Day 22 Task 2 development run produced:
- API fetch: 432.40 ms
- 50,000 records generated: 14.00 ms
- 50,000 records filtered: 8.30 ms
Console output:
API fetch completed in 432.40 ms
Generated 50,000 attendance records in 14.00 ms
Filtered 50,000 records in 8.30 ms

Additional configuration:
Configured records: 50,000
Configured days: 15
Actual records: 50,000

Actual timings can vary depending on:
- Network speed
- API response time
- Browser performance
- CPU performance
- System workload
- External API availability
API Configuration
Application settings are kept outside the JavaScript source using environment variables.

Create a .env file in the project root:
VITE_API_URL=https://rickandmortyapi.com/api/character
VITE_TOTAL_RECORDS=50000
VITE_TOTAL_DAYS=15

The .env file is excluded from Git using .gitignore.
Input Checks
The application validates user input before processing it.
Search Input
- Maximum length: 20 characters
- Leading and trailing whitespace is removed
- Search values are converted to uppercase
- Excess characters are automatically limited
Status Filter
Only the following values are accepted:
- All
- Present
- Absent
Invalid status values automatically fall back to All.
Attendance Day
Valid attendance days are restricted to:
- All
- Day 1 through Day 15
Invalid day values automatically fall back to All.
Security
The application follows basic frontend security practices:
- API configuration is kept outside application logic.
- .env is excluded from Git.
- User search input is sanitized before filtering.
- Search input length is restricted.
- Filter values are validated against allowed values.
- Attendance cards use textContent for dynamic user-facing data.
- No passwords, API keys, or private credentials are stored.
- External API errors are handled without exposing sensitive information.
Error Handling
The application handles:
- Failed API requests
- Non-success HTTP responses
- Empty API responses
- Missing API result data
- Loading states
- Invalid filter values
- Invalid search input
- No matching attendance records
When the API fails, the application displays an error state and a custom error toast instead of crashing.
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

Run tests and production build:
npm test && npm run build

GitHub Actions
GitHub Actions automatically runs:
1. Dependency installation
2. Vitest tests
3. Production build
The workflow runs on:
- Pushes to main
- Pull requests targeting main
This helps ensure that every change is tested before deployment or merging.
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
The application separates major responsibilities into dedicated functions.

The JavaScript separates:
- API fetching
- Dataset generation
- Input validation
- Filter validation
- Attendance filtering
- Card rendering
- Dashboard updates
- Loading states
- Error states
- Toast notifications
- Report interactions
The CSS separates visual effects into reusable classes and animations.

Only a limited number of matching records are rendered at a time to keep the interface responsive while processing 50,000 records.
Performance Design
The application processes all 50,000 records in JavaScript but renders only the first 100 matching records.

This reduces unnecessary DOM operations while still allowing the complete dataset to be searched and filtered.

The application also records timing information for:
- External API fetching
- Dataset generation
- Dataset filtering
Trade-offs
Rick and Morty API
The public Rick and Morty API is used because it provides a freely accessible external data source for demonstrating asynchronous Fetch operations.
Large Dataset
The application generates 50,000 local attendance records from the API response instead of requesting 50,000 records directly from the external API.

This demonstrates large dataset processing while avoiding unnecessary API requests.
Display Limit
Only the first 100 matching records are rendered on the page.

This prevents the browser from creating thousands of DOM elements at once.
External API Dependency
The application depends on an external public API.

If the API is unavailable, the application displays an error state instead of crashing.
CSS Micro-effects
Animations are intentionally subtle.

The goal is to improve visual feedback without making the interface distracting or reducing usability.
Day 22 Task 2 Result
Day 22 Task 2 successfully demonstrates:
- Asynchronous API fetching
- 50,000-record processing
- API performance measurement
- Dataset generation timing
- Filtering performance timing
- CSS micro-interactions
- Loading animations
- Custom toast notifications
- Button interactions
- Attendance card animations
- Dashboard hover effects
- Input validation
- Filter validation
- Error handling
- Edge-case handling
- Security checks
- Environment-based configuration
- Reduced-motion accessibility
- Automated testing
- GitHub Actions
- Production build validation
Performance Summary
Operation	Result
API Fetch	432.40 ms
Generate 50,000 Records	14.00 ms
Filter 50,000 Records	8.30 ms
Total Records	50,000
Attendance Days	15
Author
Chappidi Mohan

B.Tech CSE - AI