# Student Attendance Portal

A responsive and interactive Student Attendance Portal built with HTML5, CSS3, Vanilla JavaScript, Vite, and Vitest.

## Day 23 - Task 2: Mobile Breakpoint Layouts

This task extends the Student Attendance Portal with a mobile-first responsive layout system, breakpoint-based CSS adjustments, touch-friendly controls, and hover adaptations for touch devices.

The application is configured to process **55,000 attendance records** while maintaining responsive behavior across mobile, tablet, and desktop screen sizes.

## Day 23 Task 2 Improvements

- Mobile-first CSS architecture
- Responsive breakpoint layouts
- Mobile navigation layout
- Tablet layout adjustments
- Desktop layout adjustments
- Large desktop optimization
- Touch-friendly buttons
- Touch-friendly form controls
- Minimum 44px interactive targets
- Touch-device hover adaptation
- Desktop hover micro-interactions
- Responsive dashboard cards
- Responsive attendance cards
- Responsive attendance controls
- Mobile-friendly toast notifications
- Responsive typography
- Responsive spacing
- Reduced-motion accessibility support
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
- Mobile-first responsive design
- Tablet responsive layout
- Desktop responsive layout
- Touch-device hover adaptation
- Touch-friendly controls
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

## Mobile-First Design

The stylesheet follows a mobile-first approach.

The default CSS is designed for small screens first, and larger layouts are progressively enabled using media queries.

Base mobile layout includes:

- Single-column dashboard
- Single-column attendance controls
- Single-column attendance cards
- Compact navigation
- Mobile-friendly toast notifications
- Touch-friendly buttons
- Touch-friendly form controls
- Responsive typography
- Flexible content widths

This approach ensures that the application remains usable on small screens before adding larger-screen enhancements.

## Responsive Breakpoints

The application uses the following responsive breakpoints.

### Mobile

Default layout:

```text
0px and above
- Responsive spacing
- Reduced-motion accessibility support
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
- Mobile-first responsive design
- Tablet responsive layout
- Desktop responsive layout
- Touch-device hover adaptation
- Touch-friendly controls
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

## Mobile-First Design

The stylesheet follows a mobile-first approach.

The default CSS is designed for small screens first, and larger layouts are progressively enabled using media queries.

Base mobile layout includes:

- Single-column dashboard
- Single-column attendance controls
- Single-column attendance cards
- Compact navigation
- Mobile-friendly toast notifications
- Touch-friendly buttons
- Touch-friendly form controls
- Responsive typography
- Flexible content widths

This approach ensures that the application remains usable on small screens before adding larger-screen enhancements.

## Responsive Breakpoints

The application uses the following responsive breakpoints.

### Mobile

Default layout:

```text
0px and above

Features:
- One-column dashboard
- One-column attendance grid
- One-column filter controls
- Stacked navigation
- Full-width mobile toast notifications
- Minimum 44px interactive targets
Tablet
Breakpoint:
min-width: 600px

Changes include:
- Horizontal navigation
- Two-column dashboard
- Two-column attendance grid
- Two-column filter layout
- Compact desktop-style toast panel
Desktop
Breakpoint:
min-width: 900px

Changes include:
- Four-column dashboard
- Three-column attendance grid
- Three-column attendance controls
- Desktop hover effects
- Larger spacing
- Expanded hero section
Large Desktop
Breakpoint:
min-width: 1200px

Changes include:
- Larger hero typography
- Increased card padding
- Improved large-screen spacing
Touch Device Adaptation
Touch devices do not rely on hover interactions.

The stylesheet uses:
@media (hover: none) and (pointer: coarse)

to reduce hover-only behavior on touch devices.

Touch adaptations include:
- Hover transforms disabled
- Hover shadows disabled
- Hover border effects disabled
- Touch-friendly button sizing
- Touch-friendly toast close buttons
- Minimum 44px interactive targets
This prevents hover effects from creating unexpected visual behavior on smartphones and tablets.
Touch-Friendly Controls
Interactive controls use a minimum height of approximately 48px where appropriate.

Buttons include:
min-height: 48px;
min-width: 44px;

Form inputs and select elements also use a minimum height of:
min-height: 48px;

This improves usability on touchscreen devices.
Desktop Hover Interactions
Hover effects remain available on devices that support pointer interaction.

Desktop interactions include:
- Dashboard card elevation
- Attendance card elevation
- Border highlighting
- Navigation underline animation
- Button transitions
- Status badge interactions
These effects are intentionally reduced or disabled for coarse touch pointers.
Responsive Dashboard
The dashboard changes layout according to screen width.
Mobile
1 column

Tablet
2 columns

Desktop
4 columns

This keeps dashboard information readable without forcing horizontal scrolling.
Responsive Attendance Grid
The attendance records use responsive grid layouts.
Mobile
1 column

Tablet
2 columns

Desktop
3 columns

Only the first 100 matching records are rendered to the DOM even though the application processes the complete 55,000-record dataset.
Responsive Attendance Controls
The search and filtering controls also adapt to screen size.
Mobile
1 column

All controls are stacked vertically.
Tablet
2 columns

The search control spans the available width.
Desktop
2fr 1fr 1fr

The search field receives more horizontal space while the status and attendance-day filters remain compact.
Mobile-Friendly Toast Notifications
Toast notifications are responsive.

On mobile screens:
- Toasts use the available screen width
- Toasts have side margins
- Toast content remains readable
- Close buttons maintain a large touch target
On larger screens:
- Toasts move to the bottom-right area
- Maximum toast width is limited
Accessibility
The responsive design also considers accessibility.

Implemented features include:
- Visible keyboard focus indicators
- Touch-friendly interactive targets
- Responsive text sizing
- Reduced-motion support
- Accessible form controls
- Clear status badges
- Readable mobile spacing
- No forced horizontal scrolling
Reduced motion is supported through:
@media (prefers-reduced-motion: reduce)

Animations and transitions are minimized when the user has requested reduced motion.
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
Day 23 Task 2 Performance Results
The application processes:
55,000 attendance records

Measured during the development run:
API fetch completed in 415.40 ms
Generated 55,000 attendance records in 20.40 ms
Filtered 55,000 records in 4.70 ms

Performance Summary
Operation	Result
API Fetch	415.40 ms
Generate 55,000 Records	20.40 ms
Filter 55,000 Records	4.70 ms
Total Records	55,000
Attendance Days	15
Display Limit	100
Actual timings can vary depending on:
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
- Small mobile screen widths
- Tablet screen widths
- Large desktop screen widths
- Touch-device interaction
- Reduced-motion preferences
Testing
Run the automated tests:
npm test

Run the production build:
npm run build

Run the development server:
npm run dev

Run a development production-style build:
npm run build:dev

The Day 23 Task 2 changes were verified with the automated test suite.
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
Mobile-First CSS
The base stylesheet targets small screens first.

Larger layouts are introduced through responsive breakpoints.

This reduces the need to override desktop-first styles for mobile devices.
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
- Mobile-first rules
- Touch adaptations
- Reduced-motion rules
- Breakpoint-specific layouts
Performance Design
The application generates and processes all 55,000 records in JavaScript.

Only the first 100 matching records are rendered to the DOM.

This reduces unnecessary DOM operations and keeps the interface responsive while still allowing the complete dataset to be searched and filtered.
Responsive Performance Design
The responsive layout avoids unnecessary complexity by using CSS Grid and flexible widths.

The application does not create separate mobile and desktop versions of the interface.

Instead, the same HTML structure adapts using CSS breakpoints.

This reduces duplicated markup and makes the interface easier to maintain.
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
Mobile-First CSS
Mobile-first styling improves small-screen usability and makes responsive behavior easier to reason about.

The trade-off is that additional breakpoint rules are required for larger layouts.
Touch Hover Adaptation
Hover effects are reduced on touch devices.

This prevents hover-only interactions from behaving unexpectedly on mobile devices.

The trade-off is that some visual effects are not available on touch screens.
Responsive Grid
CSS Grid is used for dashboard and attendance layouts.

The trade-off is that layout behavior depends on viewport width and requires breakpoint testing.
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
Rick and Morty API
The public Rick and Morty API provides a freely accessible external data source.

The trade-off is that application startup depends on external network availability.
Day 23 Task 2 Result
Day 23 Task 2 successfully demonstrates:
- Mobile-first CSS
- Responsive breakpoint layouts
- Mobile navigation
- Tablet layout
- Desktop layout
- Large desktop layout
- Touch-friendly controls
- Touch-device hover adaptation
- Responsive dashboard
- Responsive attendance grid
- Responsive filter controls
- Mobile-friendly toast notifications
- Accessibility support
- Reduced-motion support
- 55,000-record processing
- Performance measurement
- Input validation
- Error handling
- Edge-case handling
- Security checks
- Automated testing
- GitHub Actions
- Production build verification
- Responsive UI design
- Performance-conscious DOM rendering
Performance Summary
Operation	Result
API Fetch	415.40 ms
Generate 55,000 Records	20.40 ms
Filter 55,000 Records	4.70 ms
Total Records	55,000
Attendance Days	15
Display Limit	100
Author
Chappidi Mohan

B.Tech CSE - AI