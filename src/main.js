import "./style.css";

// =====================================================
// STUDENT ATTENDANCE PORTAL
// DAY 21 - TASK 2
// =====================================================

// 3,000 students × 15 days = 45,000 records.

const TOTAL_STUDENTS = 3000;
const TOTAL_DAYS = 15;
const TOTAL_RECORDS = TOTAL_STUDENTS * TOTAL_DAYS;

const INITIAL_DISPLAY_LIMIT = 100;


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
// GENERATE DATASET
// =====================================================

const dataset = generateAttendanceRecords();

const attendanceRecords = dataset.records;

console.log(
    `Generated ${attendanceRecords.length.toLocaleString()} attendance records in ${dataset.generationTime.toFixed(2)} ms`
);


// =====================================================
// VALIDATION
// =====================================================

if (attendanceRecords.length !== TOTAL_RECORDS) {

    console.error(
        `Expected ${TOTAL_RECORDS.toLocaleString()} records but received ${attendanceRecords.length.toLocaleString()}`
    );

}


// =====================================================
// DOM ELEMENTS
// =====================================================

const studentSearch =
    document.querySelector("#studentSearch");

const statusFilter =
    document.querySelector("#statusFilter");

const dayFilter =
    document.querySelector("#dayFilter");

const attendanceGrid =
    document.querySelector("#attendanceGrid");

const resultsCount =
    document.querySelector("#resultsCount");

const noResults =
    document.querySelector("#noResults");

const reportButton =
    document.querySelector("#reportButton");


// =====================================================
// DAY FILTER OPTIONS
// =====================================================

function populateDayFilter() {

    for (let day = 1; day <= TOTAL_DAYS; day++) {

        const option =
            document.createElement("option");

        option.value = String(day);

        option.textContent =
            `Day ${day}`;

        dayFilter.appendChild(option);
    }
}

populateDayFilter();


// =====================================================
// SAFE SEARCH VALUE
// =====================================================

function getSafeSearchValue(value) {

    return String(value ?? "")
        .trim()
        .toUpperCase()
        .slice(0, 20);
}


// =====================================================
// FILTER RECORDS
// =====================================================

function filterAttendanceRecords() {

    const searchValue =
        getSafeSearchValue(studentSearch.value);

    const selectedStatus =
        statusFilter.value;

    const selectedDay =
        dayFilter.value;


    return attendanceRecords.filter((record) => {

        const matchesSearch =
            record.studentId
                .toUpperCase()
                .includes(searchValue);


        const matchesStatus =
            selectedStatus === "All" ||
            record.status === selectedStatus;


        const matchesDay =
            selectedDay === "All" ||
            record.day === Number(selectedDay);


        return (
            matchesSearch &&
            matchesStatus &&
            matchesDay
        );
    });
}


// =====================================================
// CREATE ATTENDANCE CARD
// =====================================================

function createAttendanceCard(record) {

    const article =
        document.createElement("article");

    article.className =
        "attendance-card";


    const information =
        document.createElement("div");


    const heading =
        document.createElement("h3");

    heading.textContent =
        record.studentId;


    const dayText =
        document.createElement("p");

    dayText.textContent =
        `Attendance Day ${record.day}`;


    information.appendChild(heading);
    information.appendChild(dayText);


    const status =
        document.createElement("span");

    status.className =
        `status ${record.status.toLowerCase()}`;

    status.textContent =
        record.status;


    article.appendChild(information);
    article.appendChild(status);


    return article;
}


// =====================================================
// RENDER RECORDS
// =====================================================

function renderAttendanceRecords(records) {

    attendanceGrid.innerHTML = "";


    const visibleRecords =
        records.slice(
            0,
            INITIAL_DISPLAY_LIMIT
        );


    visibleRecords.forEach((record) => {

        const card =
            createAttendanceCard(record);

        attendanceGrid.appendChild(card);
    });


    resultsCount.textContent =
        `Showing ${visibleRecords.length.toLocaleString()} of ${records.length.toLocaleString()} matching records`;


    noResults.hidden =
        records.length !== 0;


    if (records.length > INITIAL_DISPLAY_LIMIT) {

        resultsCount.textContent +=
            ` (first ${INITIAL_DISPLAY_LIMIT.toLocaleString()} displayed)`;
    }
}


// =====================================================
// UPDATE DASHBOARD
// =====================================================

function updateDashboard() {

    const todayRecords =
        attendanceRecords.filter(
            (record) => record.day === TOTAL_DAYS
        );


    const presentCount =
        todayRecords.filter(
            (record) => record.status === "Present"
        ).length;


    const absentCount =
        todayRecords.length - presentCount;


    const attendanceRate =
        todayRecords.length > 0
            ? Math.round(
                (presentCount / todayRecords.length) * 100
            )
            : 0;


    document.querySelector("#totalStudents")
        .textContent =
        TOTAL_STUDENTS.toLocaleString();


    document.querySelector("#presentToday")
        .textContent =
        presentCount.toLocaleString();


    document.querySelector("#absentToday")
        .textContent =
        absentCount.toLocaleString();


    document.querySelector("#attendanceRate")
        .textContent =
        `${attendanceRate}%`;
}


// =====================================================
// APPLY FILTERS
// =====================================================

function applyFilters() {

    const startTime =
        performance.now();


    const filteredRecords =
        filterAttendanceRecords();


    renderAttendanceRecords(
        filteredRecords
    );


    const endTime =
        performance.now();


    console.info(
        `Filtered ${filteredRecords.length.toLocaleString()} records in ${(endTime - startTime).toFixed(2)} ms`
    );
}


// =====================================================
// REAL-TIME FILTER EVENTS
// =====================================================

studentSearch.addEventListener(
    "input",
    applyFilters
);


statusFilter.addEventListener(
    "change",
    applyFilters
);


dayFilter.addEventListener(
    "change",
    applyFilters
);


// =====================================================
// REPORT BUTTON
// =====================================================

reportButton.addEventListener(
    "click",
    () => {

        window.alert(
            `Attendance report generated successfully for ${TOTAL_STUDENTS.toLocaleString()} students and ${TOTAL_DAYS} days.`
        );
    }
);


// =====================================================
// INITIAL RENDER
// =====================================================

updateDashboard();

applyFilters();


// =====================================================
// PERFORMANCE INFORMATION
// =====================================================

console.info(
    "Student Attendance Portal - Task 2"
);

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