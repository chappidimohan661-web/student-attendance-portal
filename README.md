# Student Attendance Portal

A responsive and interactive Student Attendance Portal built using semantic HTML5, responsive CSS, and Vanilla JavaScript.

## Project Overview

The Student Attendance Portal is designed to display and manage student attendance information through a clean, responsive, and interactive web interface.

The project handles a large attendance dataset containing:

- 3,000 students
- 15 attendance days
- 45,000 attendance records

## Day 21 - Task 1

### Semantic Layout and Responsive Styling

Task 1 focused on creating a responsive Student Attendance Portal using:

- Semantic HTML5 elements
- CSS Grid
- CSS Flexbox
- Responsive typography
- Mobile-friendly layouts
- Accessible navigation
- Structured dashboard sections

The attendance dataset contains 45,000 records and dataset generation time is measured using `performance.now()`.

## Day 21 - Task 2

### Interactivity with Vanilla JavaScript

Task 2 adds real-time interactivity using pure Vanilla JavaScript without external UI libraries.

### Features

- Real-time student ID search
- Attendance status filtering
- Attendance day filtering
- Dynamic attendance record rendering
- Real-time result count
- No-results message
- Interactive report generation button
- Dynamic dashboard statistics
- Performance measurement for filtering operations
- Safe search input handling
- Large dataset processing with 45,000 records

### Filtering

Users can filter attendance records using:

1. Student ID search
2. Attendance status
   - Present
   - Absent
3. Attendance day
   - Day 1 to Day 15

Filters are applied immediately whenever the user changes the search field or filter selection.

## Dataset

The application generates:

```text
3,000 Students
×
15 Days
=
45,000 Attendance Records
Each attendance record contains:
- Record ID
- Student ID
- Attendance day
- Attendance status
Technology Stack
- HTML5
- CSS3
- Vanilla JavaScript
- Vite
- Vitest
- Git
- GitHub
- GitHub Actions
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
│
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── .gitignore

Running the Project
Install dependencies:
npm install

Start the development server:
npm run dev

Build the project for production:
npm run build

Run tests:
npm test

Testing
The project uses Vitest for automated testing.

Tests verify the attendance dataset generation and expected record count.

Expected dataset:
45,000 records

Production Build
The production build is created using:
npm run build

The build completes successfully using Vite.
Performance
The application measures:
- Attendance dataset generation time
- Real-time filtering execution time
Performance is measured using:
performance.now()

This helps evaluate how the application handles the 45,000-record dataset.
Accessibility
The interface includes:
- Semantic HTML structure
- Proper form labels
- Keyboard-friendly controls
- Accessible navigation
- Live result updates using aria-live
- Clear focus states
- Responsive layouts
GitHub Actions
Automated testing and production builds are configured using GitHub Actions.

The workflow runs:
npm ci
npm test
npm run build

This helps verify that the project remains stable whenever changes are pushed to GitHub.
Security and Input Handling
The application includes basic input protection by:
- Limiting search input length
- Normalizing search values
- Using DOM APIs instead of unsafe HTML injection
- Rendering user-controlled values with textContent
Future Improvements
Possible future improvements include:
- Attendance percentage reports
- Student profile pages
- Date-based attendance tracking
- Pagination controls
- Export to CSV/PDF
- Persistent attendance storage
- Authentication and role-based access