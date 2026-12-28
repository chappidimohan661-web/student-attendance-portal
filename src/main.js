import "./style.css";

// =====================================================
// STUDENT ATTENDANCE PORTAL
// DAY 22 - TASK 1
// ASYNCHRONOUS FETCH OPERATIONS
// =====================================================

const API_URL =
    import.meta.env.VITE_API_URL ||
    "https://rickandmortyapi.com/api/character";

const TOTAL_RECORDS =
    Number(import.meta.env.VITE_TOTAL_RECORDS) || 50000;

const TOTAL_DAYS =
    Number(import.meta.env.VITE_TOTAL_DAYS) || 15;

const INITIAL_DISPLAY_LIMIT = 100;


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
// API FETCH
// =====================================================

async function fetchStudentData() {

    const startTime =
        performance.now();

    try {

        const response =
            await fetch(API_URL);

        if (!response.ok) {

            throw new Error(
                `API request failed with status ${response.status}`
            );
        }

        const data =
            await response.json();

        const endTime =
            performance.now();

        console.info(
            `API fetch completed in ${(endTime - startTime).toFixed(2)} ms`
        );

        return data;

    } catch (error) {

        console.error(
            "Failed to fetch student data:",
            error
        );

        throw error;
    }
}


// =====================================================
// CREATE 50,000 ATTENDANCE RECORDS
// =====================================================

function createAttendanceDataset(apiData) {

    const startTime =
        performance.now();

    const characters =
        Array.isArray(apiData.results)
            ? apiData.results
            : [];

    if (characters.length === 0) {

        throw new Error(
            "API returned no usable records."
        );
    }

    const records = [];

    for (
        let index = 0;
        index < TOTAL_RECORDS;
        index++
    ) {

        const character =
            characters[index % characters.length];

        const studentNumber =
            index + 1;

        const day =
            (index % TOTAL_DAYS) + 1;

        const isPresent =
            (studentNumber + day) % 10 !== 0;

        records.push({

            id: studentNumber,

            studentId:
                `STU-${String(studentNumber).padStart(5, "0")}`,

            name:
                character.name || "Unknown Student",

            day,

            status:
                isPresent
                    ? "Present"
                    : "Absent",

            sourceId:
                character.id
        });
    }

    const endTime =
        performance.now();

    console.info(
        `Generated ${records.length.toLocaleString()} attendance records in ${(endTime - startTime).toFixed(2)} ms`
    );

    return {
        records,
        processingTime:
            endTime - startTime
    };
}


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

function filterAttendanceRecords(records) {

    const searchValue =
        getSafeSearchValue(
            studentSearch.value
        );

    const selectedStatus =
        statusFilter.value;

    const selectedDay =
        dayFilter.value;

    return records.filter((record) => {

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

    const nameText =
        document.createElement("p");

    nameText.textContent =
        record.name;

    const dayText =
        document.createElement("p");

    dayText.textContent =
        `Attendance Day ${record.day}`;

    information.appendChild(heading);
    information.appendChild(nameText);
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

    if (
        records.length >
        INITIAL_DISPLAY_LIMIT
    ) {

        resultsCount.textContent +=
            ` (first ${INITIAL_DISPLAY_LIMIT.toLocaleString()} displayed)`;
    }
}


// =====================================================
// UPDATE DASHBOARD
// =====================================================

function updateDashboard(records) {

    const todayRecords =
        records.filter(
            (record) =>
                record.day === TOTAL_DAYS
        );

    const presentCount =
        todayRecords.filter(
            (record) =>
                record.status === "Present"
        ).length;

    const absentCount =
        todayRecords.length -
        presentCount;

    const attendanceRate =
        todayRecords.length > 0
            ? Math.round(
                (presentCount /
                    todayRecords.length) *
                100
            )
            : 0;

    // 50,000 records / 15 days = 3,333.33.
    // Use ceiling so the dashboard does not under-report
    // the configured record capacity.
    document.querySelector(
        "#totalStudents"
    ).textContent =
        Math.ceil(
            records.length / TOTAL_DAYS
        ).toLocaleString();

    document.querySelector(
        "#presentToday"
    ).textContent =
        presentCount.toLocaleString();

    document.querySelector(
        "#absentToday"
    ).textContent =
        absentCount.toLocaleString();

    document.querySelector(
        "#attendanceRate"
    ).textContent =
        `${attendanceRate}%`;
}


// =====================================================
// APPLY FILTERS
// =====================================================

function applyFilters(records) {

    const startTime =
        performance.now();

    const filteredRecords =
        filterAttendanceRecords(records);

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
// LOADING STATE
// =====================================================

function showLoadingState() {

    attendanceGrid.innerHTML =
        "<p>Loading attendance data...</p>";

    resultsCount.textContent =
        "Loading attendance records...";

    noResults.hidden = true;
}


// =====================================================
// ERROR STATE
// =====================================================

function showErrorState(error) {

    attendanceGrid.innerHTML =
        "<p>Unable to load attendance data. Please try again.</p>";

    resultsCount.textContent =
        "Attendance data could not be loaded.";

    noResults.hidden = true;

    console.error(
        "Application error:",
        error
    );
}


// =====================================================
// DAY FILTER OPTIONS
// =====================================================

function populateDayFilter() {

    dayFilter.innerHTML = "";

    const allOption =
        document.createElement("option");

    allOption.value = "All";

    allOption.textContent =
        "All Days";

    dayFilter.appendChild(
        allOption
    );

    for (
        let day = 1;
        day <= TOTAL_DAYS;
        day++
    ) {

        const option =
            document.createElement("option");

        option.value =
            String(day);

        option.textContent =
            `Day ${day}`;

        dayFilter.appendChild(
            option
        );
    }
}


// =====================================================
// INITIALIZE APPLICATION
// =====================================================

async function initializeApp() {

    showLoadingState();

    populateDayFilter();

    try {

        const apiData =
            await fetchStudentData();

        const dataset =
            createAttendanceDataset(
                apiData
            );

        const attendanceRecords =
            dataset.records;

        updateDashboard(
            attendanceRecords
        );

        studentSearch.addEventListener(
            "input",
            () =>
                applyFilters(
                    attendanceRecords
                )
        );

        statusFilter.addEventListener(
            "change",
            () =>
                applyFilters(
                    attendanceRecords
                )
        );

        dayFilter.addEventListener(
            "change",
            () =>
                applyFilters(
                    attendanceRecords
                )
        );

        reportButton.addEventListener(
            "click",
            () => {

                window.alert(
                    `Attendance report generated successfully for ${Math.ceil(attendanceRecords.length / TOTAL_DAYS).toLocaleString()} students and ${TOTAL_DAYS} days.`
                );
            }
        );

        applyFilters(
            attendanceRecords
        );

        console.info(
            "Student Attendance Portal - Day 22 Task 1"
        );

        console.info(
            `API URL: ${API_URL}`
        );

        console.info(
            `Configured records: ${TOTAL_RECORDS.toLocaleString()}`
        );

        console.info(
            `Configured days: ${TOTAL_DAYS}`
        );

        console.info(
            `Actual records: ${attendanceRecords.length.toLocaleString()}`
        );

        console.info(
            `Dataset processing time: ${dataset.processingTime.toFixed(2)} ms`
        );

    } catch (error) {

        showErrorState(error);
    }
}


// =====================================================
// START APPLICATION
// =====================================================

initializeApp();