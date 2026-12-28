# Student Attendance Portal

A responsive and interactive Student Attendance Portal built with HTML5, CSS3, Vanilla JavaScript, Vite, and Vitest.

## Day 23 - Task 1: Vite Configuration Environments

This task extends the Student Attendance Portal with advanced Vite configuration and environment-based build settings.

The application is configured to process **55,000 attendance records** while using Vite environments, absolute imports, build optimization, and asset processing.

## Day 23 Task 1 Improvements

- Vite development environment configuration
- Vite production environment configuration
- Environment-based application settings
- Absolute imports using Vite aliases
- Production build optimization
- JavaScript target configuration
- CSS minification
- Asset hashing
- Asset processing
- Source map control
- Development server configuration
- 55,000-record dataset processing
- Performance timing
- Input validation
- Error handling
- Edge-case handling
- Security checks
- Automated testing
- GitHub Actions
- Production build verification
- Design documentation
- Trade-off documentation

## Features

- Asynchronous Fetch API integration
- Public Rick and Morty API
- 55,000 attendance records
- 15 attendance days
- Real-time student search
- Attendance status filtering
- Attendance day filtering
- Dynamic attendance cards
- Dynamic dashboard statistics
- Loading animation
- Custom toast notifications
- Attendance card micro-interactions
- Dashboard hover effects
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

## Vite Environment Configuration

The application uses Vite environment modes to separate development and production configuration.

### Development

The development environment is configured using:

```text
.env.development
Configuration:
VITE_API_URL=https://rickandmortyapi.com/api/character
VITE_TOTAL_RECORDS=55000
VITE_TOTAL_DAYS=15
VITE_APP_ENV=development

Production
The production environment is configured using:
.env.production

Configuration:
VITE_API_URL=https://rickandmortyapi.com/api/character
VITE_TOTAL_RECORDS=55000
VITE_TOTAL_DAYS=15
VITE_APP_ENV=production

The main .env file is also configured for the project:
VITE_API_URL=https://rickandmortyapi.com/api/character
VITE_TOTAL_RECORDS=55000
VITE_TOTAL_DAYS=15
VITE_APP_ENV=development

Environment files are excluded from Git using .gitignore.
Vite Configuration
The project uses:
vite.config.js

The configuration provides:
- Environment variable loading
- Absolute import aliases
- JavaScript build target
- Production minification
- CSS minification
- Asset processing
- Hashed asset filenames
- Source map control
- Development server configuration
Absolute Imports
Vite aliases are configured to simplify imports.

Available aliases:
@      -> src
@src   -> src

Example:
import "@src/style.css";

This avoids relying on relative paths such as:
import "./style.css";

Absolute imports make the project easier to maintain as the source structure grows.
Build Optimization
Production builds use Vite optimization features.
JavaScript
The production build targets:
ES2020

JavaScript is minified using Vite's build pipeline.
CSS
CSS is minified during production builds.
Assets
Assets are processed using hashed filenames:
assets/[name]-[hash].js
assets/[name]-[hash][extname]

Hashing helps browsers cache assets safely while allowing updated assets to receive new filenames.
Source Maps
Production source maps are disabled:
sourcemap: false

This reduces unnecessary production output and avoids exposing source mapping information.
Asset Inline Limit
Small assets can be inlined when appropriate using the configured asset inline limit.
Environment Modes
Development mode:
npm run dev

Development build:
npm run build:dev

Production build:
npm run build

Production preview:
npm run preview

Dataset
The application is configured to generate:
- Total Records: 55,000
- Attendance Days: 15
- API Source: Rick and Morty Character API
- Display Limit: 100 matching records
- Dataset Generation: Local processing from API results
The API response is reused cyclically to generate the required 55,000 attendance records.

This demonstrates large dataset processing without sending unnecessary requests to the public API.
Performance
Performance is measured using:
performance.now()

The application measures:
- External API fetch time
- Dataset generation time
- Dataset filtering time
Day 23 Performance Requirement
The application now processes:
55,000 attendance records

The exact timing is recorded in the browser console during the development run.

Example console output:
API fetch completed in XX.XX ms
Generated 55,000 attendance records in XX.XX ms
Filtered XXXXX records in XX.XX ms

Actual timings depend on:
- Network speed
- API response time
- Browser performance
- CPU performance
- System workload
- External API availability
Input Checks
The application validates user input before processing it.
Search Input
- Maximum length: 20 characters
- Leading and trailing whitespace is removed
- Search values are converted to uppercase
- Excess characters are automatically limited
Status Filter
Only these values are accepted:
- All
- Present
- Absent
Invalid values automatically fall back to:
All

Attendance Day
Valid values are:
- All
- Day 1 through Day 15
Invalid values automatically fall back to:
All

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
When the API fails, the application displays an error state and notification instead of crashing.
Security
The application follows basic frontend security practices:
- Environment configuration is kept outside application logic.
- Environment files are excluded from Git.
- Search input is length-limited.
- Search values are sanitized before filtering.
- Filter values are validated against allowed values.
- Dynamic user-facing data uses textContent.
- No passwords or private credentials are stored.
- API errors do not expose sensitive information.
Edge Cases
The application handles:
- Empty API results
- Missing API results
- API request failure
- Invalid status values
- Invalid attendance day values
- Empty search values
- Search values longer than 20 characters
- No matching attendance records
- Large dataset generation
- Large dataset filtering
Testing
Run the automated tests:
npm test

Run the production build:
npm run build

Run the development server:
npm run dev

Run a development production-style build:
npm run build:dev

Production-Ready Workflow
Install dependencies:
npm ci

Run tests and production build:
npm test && npm run build

This verifies both the automated tests and production compilation.
GitHub Actions
GitHub Actions automatically performs:
1. Repository checkout
2. Node.js setup
3. Dependency installation
4. Vitest tests
5. Production build
The workflow runs on:
- Pushes to main
- Pull requests targeting main
This helps ensure every change is tested and production-build compatible.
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
├── .env.development
├── .env.production
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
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
The project separates configuration from application logic.
Configuration
Vite configuration is maintained in:
vite.config.js

Environment-specific settings are maintained outside the JavaScript source.
Application Logic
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
Styling
CSS contains reusable:
- Transitions
- Animations
- Loading states
- Toast effects
- Responsive rules
- Reduced-motion rules
Performance Design
The application generates and processes all 55,000 records in JavaScript.

Only the first 100 matching records are rendered to the DOM.

This reduces unnecessary DOM operations and keeps the interface responsive while still allowing the complete dataset to be searched and filtered.
Build Design
The Vite configuration is designed to provide a lightweight production build.

The configuration includes:
- ES2020 build target
- JavaScript minification
- CSS minification
- Hashed assets
- Controlled asset inlining
- Disabled production source maps
- Absolute source aliases
These settings provide a balance between build performance, browser compatibility, caching, and output size.
Trade-offs
Environment Files
Separate development and production environment files make configuration easier to manage.

However, Vite variables prefixed with VITE_ are exposed to client-side code.

Therefore, private secrets must never be stored in these variables.
Rick and Morty API
The public Rick and Morty API provides a freely accessible external data source.

The trade-off is that application startup depends on external network availability.
Large Dataset
The application generates 55,000 local records from the API response instead of requesting 55,000 records from the API.

This demonstrates large dataset processing while avoiding unnecessary API traffic.
Display Limit
Only the first 100 matching records are rendered.

This reduces DOM workload and improves interface responsiveness.
Production Source Maps
Production source maps are disabled.

This reduces build output but makes production debugging less convenient.
Asset Hashing
Hashed asset filenames improve browser caching.

The trade-off is that generated filenames change between builds.
Day 23 Task 1 Result
Day 23 Task 1 successfully demonstrates:
- Vite configuration environments
- Development and production modes
- Environment-based settings
- Absolute imports
- Build optimization
- CSS processing
- Asset processing
- Hashed production assets
- 55,000-record processing
- Performance measurement
- Input validation
- Error handling
- Edge-case handling
- Security checks
- Automated testing
- GitHub Actions
- Production build configuration
- Responsive UI
- Reduced-motion accessibility
Performance Summary
Operation	Result
API Fetch	Measured at runtime
Generate 55,000 Records	Measured at runtime
Filter 55,000 Records	Measured at runtime
Total Records	55,000
Attendance Days	15
Display Limit	100
Author
Chappidi Mohan

B.Tech CSE - AI