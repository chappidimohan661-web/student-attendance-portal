# Student Attendance Portal

A responsive, accessible, and interactive Student Attendance Portal built with HTML5, CSS3, Vanilla JavaScript, Vite, and Vitest.

The application is designed to handle large generated attendance datasets while maintaining accessibility, responsive layouts, state persistence, validation, testing, and production-ready performance.

## Day 24 - Task 2: Web Accessibility Ally Audit

Day 24 Task 2 focuses on accessibility improvements, keyboard navigation, ARIA support, contrast guidelines, responsive behavior, and Lighthouse auditing.

The application handles:

- 60,000 attendance records
- 15 attendance days
- Local storage persistence
- Student bookmarks
- Keyboard-accessible controls
- ARIA labels and states
- Visible keyboard focus indicators
- Accessible form controls
- Reduced-motion support
- Responsive layouts
- Input validation
- Error handling
- Performance monitoring
- Automated testing
- Production builds

## Features

### Dashboard

- Total student count
- Present students
- Absent students
- Attendance percentage
- Dynamic statistics
- Accessible status announcements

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
- Keyboard-accessible controls
- Accessible bookmark state

### State Persistence

The following values are stored using `localStorage`:

```text
studentAttendance.search
studentAttendance.status
studentAttendance.day
studentAttendance.bookmarks
The application safely restores these values when the page loads.

Saved state remains available after:
- Page refresh
- Browser navigation
- Reopening the application
Bookmark System
Students can be bookmarked using the star button.

Bookmark states:
☆ = Not bookmarked
★ = Bookmarked

Bookmark data is stored as a JSON array in localStorage.

Bookmark buttons use:
aria-label
aria-pressed

to provide accessible state information.
Accessibility
The application was audited using Lighthouse.

Accessibility improvements include:
- Semantic HTML5 structure
- Accessible navigation
- Skip-to-content link
- Accessible form labels
- ARIA labels
- ARIA live regions
- aria-busy loading state
- aria-pressed bookmark state
- Keyboard-friendly controls
- Visible :focus-visible indicators
- Accessible buttons
- Accessible search controls
- Accessible status messages
- Reduced-motion support
- Improved color contrast
- Touch-friendly interactive targets
- Keyboard-navigable interactive elements
Lighthouse Accessibility Result
Accessibility: 100/100

Lighthouse Audit
The production preview build was tested using Google Lighthouse.

Final Lighthouse results:
Performance:      100/100
Accessibility:    100/100
Best Practices:   100/100
SEO:              100/100

The Lighthouse audit was performed against the production preview rather than the Vite development server.
Performance
The application generates and processes 60,000 attendance records.

Performance timings are measured using:
performance.now()

The application reports:
- API fetch time
- Dataset generation time
- Filtering time
Timing values may vary depending on:
- Browser
- Device performance
- Network speed
- API response time
- System load
Large Dataset Optimization
The complete 60,000-record dataset can be filtered without rendering all records simultaneously.

Only the first 100 matching records are rendered to the DOM at once.

This reduces DOM overhead while allowing filtering across the complete dataset.

Search input uses a small debounce interval to prevent unnecessary filtering operations during rapid typing.

DOM rendering also uses DocumentFragment to reduce repeated layout and rendering work.
API
The application uses the public Rick and Morty API as the source dataset.

Configured through Vite environment variables:
VITE_API_URL=https://rickandmortyapi.com/api/character
VITE_TOTAL_RECORDS=60000
VITE_TOTAL_DAYS=15
VITE_APP_ENV=development

Environment configuration is separated from application logic.

Environment files containing local configuration are excluded from Git using .gitignore.
Input Validation
The application validates:
- Search input length
- Attendance status values
- Attendance day values
- Stored localStorage values
- API response data
- User-provided filter values
Search input is limited to 20 characters.

Invalid stored filter values automatically fall back to safe defaults.
Error Handling
The application handles:
- API request failures
- Empty API responses
- Invalid API data
- localStorage read failures
- localStorage write failures
- Invalid saved filter values
- Invalid user input
- Corrupted bookmark storage
- Zero matching records
User-friendly toast notifications are displayed for important application events.
Responsive Design
The portal follows a mobile-first responsive approach.

Supported layouts include:
- Mobile
- Tablet
- Desktop
- Large desktop
Touch devices receive larger interactive targets for easier use.

The layout adapts navigation, dashboard cards, filters, attendance records, and report sections according to screen size.
Testing
Tests are executed using Vitest.

Run:
npm test

The test suite verifies application behavior and edge cases.

Tests are also executed through GitHub Actions on pushes and pull requests.
Production Build
Create a production build using:
npm run build

The production build is generated using Vite.

A successful production build confirms that the application can be compiled for deployment.
Production Preview
To test the production build locally:
npm run build
npm run preview

The Lighthouse audit was performed using the production preview.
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
- No dangerous HTML injection is used for user-controlled values.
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
- Invalid stored state
- Large generated datasets
Design Notes
The application uses a lightweight Vanilla JavaScript architecture instead of a large frontend framework.

This keeps the project:
- Easy to understand
- Lightweight
- Fast to load
- Simple to test
- Suitable for large generated datasets
- Easy to maintain
Accessibility is implemented directly through semantic HTML, ARIA attributes, keyboard-friendly controls, focus states, and reduced-motion support.

State persistence is implemented through reusable storage helper functions.

Bookmarks are stored as a Set in application memory and serialized to JSON for browser storage.
Trade-offs
Vanilla JavaScript
Advantages:
- No large framework dependency
- Small production bundle
- Easy to understand
- Simple deployment
- Direct browser API usage
Limitations:
- More manual DOM management
- More responsibility for accessibility implementation
- State management must be handled manually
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

The complete dataset remains available for filtering, while only the first 100 matching records are rendered at one time.

This reduces DOM overhead and improves responsiveness.
Continuous Integration
GitHub Actions is configured to run project tests on pushes and pull requests.

The CI workflow helps verify that the project remains stable after changes.
One-Command Verification
Run:
npm test

Then:
npm run build

Both commands must complete successfully before submission.

For production preview testing:
npm run preview

Day 24 Task 2 Result
The Student Attendance Portal now supports:
- 60,000 attendance records
- 15 attendance days
- Search persistence
- Status filter persistence
- Day filter persistence
- Student bookmarks
- Bookmark persistence
- Input validation
- localStorage error handling
- Responsive UI
- Mobile-first layouts
- Keyboard accessibility
- ARIA support
- Visible focus states
- Reduced-motion support
- Improved contrast
- Lighthouse accessibility audit
- Lighthouse performance audit
- Automated tests
- GitHub Actions verification
- Production build
- Production preview
- Performance monitoring
- Large dataset optimization
- Security checks
- Edge-case handling
Lighthouse Final Results
Performance:      100/100
Accessibility:    100/100
Best Practices:   100/100
SEO:              100/100

Conclusion
Day 24 Task 2 successfully completes the Web Accessibility Ally Audit for the Student Attendance Portal.

The application now combines large dataset handling, state persistence, accessibility, responsive design, input validation, error handling, automated testing, performance monitoring, security considerations, and production-ready build practices.

The final production preview achieved perfect Lighthouse scores across Performance, Accessibility, Best Practices, and SEO.