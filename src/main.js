import "./style.css";

// =====================================================
// STUDENT ATTENDANCE PORTAL
// DAY 21 - TASK 1
// =====================================================

// Generate a large attendance dataset.
// 3,000 students × 15 days = 45,000 records.

const TOTAL_STUDENTS = 3000;
const TOTAL_DAYS = 15;
const TOTAL_RECORDS = TOTAL_STUDENTS * TOTAL_DAYS;


// =====================================================
// DATA GENERATION
// =====================================================

function generateAttendanceRecords() {
    const records = [];

    const startTime = performance.now();

    for (let student = 1; student <= TOTAL_STUDENTS; student++) {

        for (let day = 1; day <= TOTAL_DAYS; day++) {

            const isPresent =
                (student + day) % 10 !== 0;

            records.push({
                id: records.length + 1,
                studentId: `STU-${String(student).padStart(4, "0")}`,
                day,
                status: isPresent ? "Present" : "Absent"
            });
        }
    }

    const endTime = performance.now();

    return {
        records,
        generationTime: endTime - startTime
    };
}


// =====================================================
// GENERATE 45,000 RECORDS
// =====================================================

const dataset = generateAttendanceRecords();

console.log(
    `Generated ${dataset.records.length.toLocaleString()} attendance records in ${dataset.generationTime.toFixed(2)} ms`
);


// =====================================================
// VALIDATION
// =====================================================

if (dataset.records.length !== TOTAL_RECORDS) {
    console.error(
        `Expected ${TOTAL_RECORDS.toLocaleString()} records but received ${dataset.records.length.toLocaleString()}`
    );
}


// =====================================================
// REPORT BUTTON
// =====================================================

const reportButton =
    document.querySelector("#reportButton");

if (reportButton) {

    reportButton.addEventListener("click", () => {

        const message =
            `Attendance report generated successfully for ${TOTAL_STUDENTS.toLocaleString()} students and ${TOTAL_DAYS} days.`;

        window.alert(message);
    });
}


// =====================================================
// PERFORMANCE INFORMATION
// =====================================================

console.info("Student Attendance Portal");
console.info(
    `Total students: ${TOTAL_STUDENTS.toLocaleString()}`
);
console.info(
    `Attendance days: ${TOTAL_DAYS}`
);
console.info(
    `Total records: ${TOTAL_RECORDS.toLocaleString()}`
);
console.info(
    `Generation time: ${dataset.generationTime.toFixed(2)} ms`
);