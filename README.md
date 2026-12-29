# Student Attendance Portal

A responsive and interactive Student Attendance Portal built with HTML5, CSS3, Vanilla JavaScript, Vite, and Vitest.

## Day 24 - Task 1: State Persistence with Local Storage

This task adds client-side state persistence using the browser `localStorage` API.

The application now preserves:

- Search input
- Attendance status filter
- Attendance day filter
- Student bookmarks

Saved state remains available after refreshing the browser.

## New Day 24 Requirement

The application now handles:

- 60,000 attendance records
- 15 attendance days
- Local storage persistence
- Bookmark management
- Input validation
- Safe storage error handling
- Performance timing

## Features

### Dashboard

- Total student count
- Present students
- Absent students
- Attendance percentage
- Dynamic statistics

### Attendance Records

- Student ID
- Student name
- Attendance day
- Present/Absent status
- Bookmark button
- Real-time search
- Status filtering
- Day filtering
- Responsive record cards

### State Persistence

The following values are stored using `localStorage`:

```text
studentAttendance.search
studentAttendance.status
studentAttendance.day
studentAttendance.bookmarks
The application safely restores these values when the page loads.
Bookmark System
Students can be bookmarked using the star button.

Bookmark states:
☆ = Not bookmarked
★ = Bookmarked

Bookmark data is stored as a JSON array in localStorage.

Bookmarks remain available after:
- Page refresh
- Browser navigation
- Reopening the application
Input Validation
The application validates:
- Search input length
- Attendance status values
- Attendance day values
- Stored localStorage values
- API response data
Search input is limited to 20 characters.

Invalid stored filter values automatically fall back to safe defaults.
API
The application uses the public Rick and Morty API as the source dataset.

Configured through Vite environment variables:
VITE_API_URL=https://rickandmortyapi.com/api/character
VITE_TOTAL_RECORDS=60000
VITE_TOTAL_DAYS=15
VITE_APP_ENV=development

Environment files are excluded from Git using .gitignore.
Performance
The application generates 60,000 attendance records from the API response.

Performance timings are measured using:
performance.now()

The application reports:
- API fetch time
- Dataset generation time
- Filtering time
The exact timing values can vary depending on the system, browser, network, and API response time.
Error Handling
The application handles:
- API request failures
- Empty API responses
- Invalid API data
- localStorage read failures
- localStorage write failures
- Invalid saved filter values
- Invalid user input
User-friendly toast notifications are displayed for important application events.
Accessibility
The application includes:
- Semantic HTML
- Accessible form labels
- Keyboard-friendly controls
- ARIA attributes
- Accessible bookmark buttons
- aria-pressed bookmark state
- Toast notifications using aria-live
- Visible focus states
- Reduced-motion support
Responsive Design
The portal follows a mobile-first responsive approach.

Supported layouts include:
- Mobile
- Tablet
- Desktop
- Large desktop
Touch devices receive larger interactive targets for easier use.
Testing
Tests are executed using Vitest.

Run:
npm test

The project is tested before commits and pushes.
Production Build
Create a production build using:
npm run build

The production build is generated using Vite.
Development
Start the development server:
npm run dev

Project Structure
student-attendance-portal/
├── .github/
│   └── workflows/
│       └── tests.yml
├── public/
├── src/
│   ├── main.js
│   └── style.css
├── tests/
├── .env
├── .env.development
├── .env.production
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md

Security Considerations
- No API secrets are stored in source code.
- Environment configuration is separated from application logic.
- .env files are excluded from Git.
- User input is validated before filtering.
- API responses are validated before dataset generation.
- DOM content is inserted using safe text operations instead of unsafe HTML injection.
- localStorage failures are handled without crashing the application.
Edge Cases
The application handles:
- Empty search values
- Long search input
- Invalid attendance status
- Invalid attendance day
- Empty API results
- API request failures
- Corrupted bookmark storage
- Missing localStorage values
- localStorage access failures
- Zero matching records
Design Notes
The application uses a lightweight Vanilla JavaScript architecture instead of a large frontend framework.

This keeps the project:
- Easy to understand
- Lightweight
- Fast to load
- Simple to test
- Suitable for large generated datasets
State persistence is implemented through small reusable storage helper functions.

Bookmarks are stored as a Set in application memory and serialized to JSON for browser storage.
Trade-offs
localStorage
Advantages:
- Simple browser-native API
- No backend required
- Persistent across page refreshes
- Easy to implement
Limitations:
- Storage is browser-specific
- Storage capacity is limited
- Data is not synchronized between devices
Large Dataset
Generating 60,000 records provides a realistic performance test.

Only the first 100 matching records are rendered at once to reduce DOM overhead.

This improves responsiveness while still allowing filtering across the complete dataset.
Continuous Integration
GitHub Actions is configured to run project tests on pushes and pull requests.

The CI workflow verifies that the project remains stable after changes.
One-Command Verification
Run:
npm test

Then:
npm run build

Both commands must complete successfully before submission.
Day 24 Task 1 Result
The Student Attendance Portal now supports:
- 60,000 records
- 15 attendance days
- Search persistence
- Status filter persistence
- Day filter persistence
- Student bookmarks
- Bookmark persistence
- Input validation
- localStorage error handling
- Responsive UI
- Accessibility
- Automated tests
- Production build
- Performance monitoring
- GitHub Actions verification
Conclusion
Day 24 Task 1 successfully adds browser-based state persistence to the Student Attendance Portal while maintaining responsive performance, accessibility, validation, testing, and production-ready build practices.