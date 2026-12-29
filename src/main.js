import "@src/style.css";

const API_URL =
    import.meta.env.VITE_API_URL ||
    "https://rickandmortyapi.com/api/character";

const TOTAL_RECORDS =
    Number(import.meta.env.VITE_TOTAL_RECORDS) || 60000;

const TOTAL_DAYS =
    Number(import.meta.env.VITE_TOTAL_DAYS) || 15;

const APP_ENV =
    import.meta.env.VITE_APP_ENV ||
    "development";

const INITIAL_DISPLAY_LIMIT = 100;
const MAX_SEARCH_LENGTH = 20;
const SEARCH_DEBOUNCE_MS = 150;

const STORAGE_KEYS = {
    search: "studentAttendance.search",
    status: "studentAttendance.status",
    day: "studentAttendance.day",
    bookmarks: "studentAttendance.bookmarks"
};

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


/* =====================================================
   TOAST
   ===================================================== */

function getToastContainer() {
    let container =
        document.querySelector("#toastContainer");

    if (!container) {
        container =
            document.createElement("div");

        container.id = "toastContainer";
        container.className = "toast-container";

        container.setAttribute(
            "aria-live",
            "polite"
        );

        container.setAttribute(
            "aria-atomic",
            "true"
        );

        document.body.appendChild(container);
    }

    return container;
}

function showToast(
    message,
    type = "info",
    duration = 3500
) {
    const container =
        getToastContainer();

    const toast =
        document.createElement("div");

    toast.className =
        `toast ${type}`;

    const messageElement =
        document.createElement("div");

    messageElement.className =
        "toast-message";

    messageElement.textContent =
        message;

    const closeButton =
        document.createElement("button");

    closeButton.className =
        "toast-close";

    closeButton.type = "button";
    closeButton.textContent = "×";

    closeButton.setAttribute(
        "aria-label",
        "Close notification"
    );

    toast.appendChild(messageElement);
    toast.appendChild(closeButton);

    container.appendChild(toast);

    const removeToast = () => {
        if (!toast.isConnected) {
            return;
        }

        toast.classList.add("hide");

        window.setTimeout(() => {
            toast.remove();
        }, 220);
    };

    closeButton.addEventListener(
        "click",
        removeToast
    );

    window.setTimeout(
        removeToast,
        duration
    );
}


/* =====================================================
   SAFE LOCAL STORAGE
   ===================================================== */

function readStorage(
    key,
    fallback = ""
) {
    try {
        const value =
            localStorage.getItem(key);

        return value === null
            ? fallback
            : value;
    } catch (error) {
        console.warn(
            `Unable to read localStorage key: ${key}`,
            error
        );

        return fallback;
    }
}

function writeStorage(
    key,
    value
) {
    try {
        localStorage.setItem(
            key,
            String(value)
        );

        return true;
    } catch (error) {
        console.warn(
            `Unable to save localStorage key: ${key}`,
            error
        );

        return false;
    }
}

function removeStorage(key) {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.warn(
            `Unable to remove localStorage key: ${key}`,
            error
        );
    }
}


/* =====================================================
   BOOKMARK STORAGE
   ===================================================== */

function getBookmarks() {
    try {
        const stored =
            localStorage.getItem(
                STORAGE_KEYS.bookmarks
            );

        if (!stored) {
            return new Set();
        }

        const parsed =
            JSON.parse(stored);

        if (!Array.isArray(parsed)) {
            return new Set();
        }

        return new Set(
            parsed
                .map((id) => String(id))
                .filter(Boolean)
        );
    } catch (error) {
        console.warn(
            "Unable to read bookmarks from localStorage.",
            error
        );

        return new Set();
    }
}

function saveBookmarks(bookmarks) {
    try {
        localStorage.setItem(
            STORAGE_KEYS.bookmarks,
            JSON.stringify(
                Array.from(bookmarks)
            )
        );

        return true;
    } catch (error) {
        console.warn(
            "Unable to save bookmarks to localStorage.",
            error
        );

        return false;
    }
}

let bookmarkedStudentIds =
    getBookmarks();


/* =====================================================
   FETCH API
   ===================================================== */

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

        const fetchTime =
            performance.now() -
            startTime;

        console.info(
            `API fetch completed in ${fetchTime.toFixed(2)} ms`
        );

        return {
            data,
            fetchTime
        };
    } catch (error) {
        console.error(
            "Failed to fetch student data:",
            error
        );

        throw error;
    }
}


/* =====================================================
   DATASET GENERATION
   ===================================================== */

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
            characters[
                index % characters.length
            ];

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
                character.name ||
                "Unknown Student",

            day,

            status:
                isPresent
                    ? "Present"
                    : "Absent",

            sourceId:
                character.id
        });
    }

    const processingTime =
        performance.now() -
        startTime;

    console.info(
        `Generated ${records.length.toLocaleString()} attendance records in ${processingTime.toFixed(2)} ms`
    );

    return {
        records,
        processingTime
    };
}


/* =====================================================
   INPUT VALIDATION
   ===================================================== */

function getSafeSearchValue(value) {
    return String(value ?? "")
        .trim()
        .toUpperCase()
        .slice(0, MAX_SEARCH_LENGTH);
}

function getSafeStatus(value) {
    const allowedStatuses = [
        "All",
        "Present",
        "Absent"
    ];

    return allowedStatuses.includes(value)
        ? value
        : "All";
}

function getSafeDay(value) {
    if (value === "All") {
        return "All";
    }

    const numericDay =
        Number(value);

    if (
        Number.isInteger(numericDay) &&
        numericDay >= 1 &&
        numericDay <= TOTAL_DAYS
    ) {
        return String(numericDay);
    }

    return "All";
}


/* =====================================================
   RESTORE SAVED STATE
   ===================================================== */

function restoreSavedState() {
    const savedSearch =
        getSafeSearchValue(
            readStorage(
                STORAGE_KEYS.search,
                ""
            )
        );

    const savedStatus =
        getSafeStatus(
            readStorage(
                STORAGE_KEYS.status,
                "All"
            )
        );

    const savedDay =
        getSafeDay(
            readStorage(
                STORAGE_KEYS.day,
                "All"
            )
        );

    studentSearch.value =
        savedSearch;

    statusFilter.value =
        savedStatus;

    dayFilter.value =
        savedDay;
}

function saveCurrentState() {
    const safeSearch =
        getSafeSearchValue(
            studentSearch.value
        );

    const safeStatus =
        getSafeStatus(
            statusFilter.value
        );

    const safeDay =
        getSafeDay(
            dayFilter.value
        );

    writeStorage(
        STORAGE_KEYS.search,
        safeSearch
    );

    writeStorage(
        STORAGE_KEYS.status,
        safeStatus
    );

    writeStorage(
        STORAGE_KEYS.day,
        safeDay
    );
}


/* =====================================================
   FILTER
   ===================================================== */

function filterAttendanceRecords(records) {
    const searchValue =
        getSafeSearchValue(
            studentSearch.value
        );

    const selectedStatus =
        getSafeStatus(
            statusFilter.value
        );

    const selectedDay =
        getSafeDay(
            dayFilter.value
        );

    const numericDay =
        selectedDay === "All"
            ? null
            : Number(selectedDay);

    return records.filter((record) => {
        const matchesSearch =
            searchValue === "" ||
            record.studentId
                .toUpperCase()
                .includes(searchValue);

        const matchesStatus =
            selectedStatus === "All" ||
            record.status === selectedStatus;

        const matchesDay =
            numericDay === null ||
            record.day === numericDay;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesDay
        );
    });
}


/* =====================================================
   ATTENDANCE CARD
   ===================================================== */

function createAttendanceCard(
    record,
    index = 0
) {
    const article =
        document.createElement("article");

    article.className =
        "attendance-card";

    article.style.animationDelay =
        `${Math.min(index, 20) * 15}ms`;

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


    /* =================================================
       BOOKMARK BUTTON
       ================================================= */

    const bookmarkButton =
        document.createElement("button");

    bookmarkButton.type =
        "button";

    bookmarkButton.className =
        "bookmark-button";

    const isBookmarked =
        bookmarkedStudentIds.has(
            String(record.studentId)
        );

    bookmarkButton.textContent =
        isBookmarked
            ? "★"
            : "☆";

    bookmarkButton.setAttribute(
        "aria-label",
        isBookmarked
            ? `Remove bookmark for ${record.studentId}`
            : `Bookmark ${record.studentId}`
    );

    bookmarkButton.setAttribute(
        "aria-pressed",
        String(isBookmarked)
    );

    bookmarkButton.addEventListener(
        "click",
        () => {
            const studentId =
                String(record.studentId);

            if (
                bookmarkedStudentIds.has(
                    studentId
                )
            ) {
                bookmarkedStudentIds.delete(
                    studentId
                );

                bookmarkButton.textContent =
                    "☆";

                bookmarkButton.setAttribute(
                    "aria-label",
                    `Bookmark ${record.studentId}`
                );

                bookmarkButton.setAttribute(
                    "aria-pressed",
                    "false"
                );

                saveBookmarks(
                    bookmarkedStudentIds
                );

                showToast(
                    `${record.studentId} removed from bookmarks.`,
                    "info",
                    2500
                );
            } else {
                bookmarkedStudentIds.add(
                    studentId
                );

                bookmarkButton.textContent =
                    "★";

                bookmarkButton.setAttribute(
                    "aria-label",
                    `Remove bookmark for ${record.studentId}`
                );

                bookmarkButton.setAttribute(
                    "aria-pressed",
                    "true"
                );

                saveBookmarks(
                    bookmarkedStudentIds
                );

                showToast(
                    `${record.studentId} bookmarked.`,
                    "success",
                    2500
                );
            }
        }
    );

    const rightSide =
        document.createElement("div");

    rightSide.style.display =
        "flex";

    rightSide.style.alignItems =
        "center";

    rightSide.style.gap =
        "0.6rem";

    rightSide.appendChild(
        bookmarkButton
    );

    rightSide.appendChild(
        status
    );

    article.appendChild(
        information
    );

    article.appendChild(
        rightSide
    );

    return article;
}


/* =====================================================
   RENDER
   ===================================================== */

function renderAttendanceRecords(records) {
    attendanceGrid.innerHTML = "";

    const visibleRecords =
        records.slice(
            0,
            INITIAL_DISPLAY_LIMIT
        );

    const fragment =
        document.createDocumentFragment();

    visibleRecords.forEach(
        (record, index) => {
            const card =
                createAttendanceCard(
                    record,
                    index
                );

            fragment.appendChild(card);
        }
    );

    attendanceGrid.appendChild(
        fragment
    );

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


/* =====================================================
   DASHBOARD
   ===================================================== */

function updateDashboard(records) {
    let todayCount = 0;
    let presentCount = 0;

    for (const record of records) {
        if (record.day === TOTAL_DAYS) {
            todayCount++;

            if (record.status === "Present") {
                presentCount++;
            }
        }
    }

    const absentCount =
        todayCount -
        presentCount;

    const attendanceRate =
        todayCount > 0
            ? Math.round(
                (presentCount /
                    todayCount) *
                100
            )
            : 0;

    const totalStudentsElement =
        document.querySelector(
            "#totalStudents"
        );

    const presentTodayElement =
        document.querySelector(
            "#presentToday"
        );

    const absentTodayElement =
        document.querySelector(
            "#absentToday"
        );

    const attendanceRateElement =
        document.querySelector(
            "#attendanceRate"
        );

    if (totalStudentsElement) {
        totalStudentsElement.textContent =
            Math.ceil(
                records.length /
                TOTAL_DAYS
            ).toLocaleString();
    }

    if (presentTodayElement) {
        presentTodayElement.textContent =
            presentCount.toLocaleString();
    }

    if (absentTodayElement) {
        absentTodayElement.textContent =
            absentCount.toLocaleString();
    }

    if (attendanceRateElement) {
        attendanceRateElement.textContent =
            `${attendanceRate}%`;
    }
}


/* =====================================================
   APPLY FILTERS
   ===================================================== */

function applyFilters(records) {
    const startTime =
        performance.now();

    saveCurrentState();

    const filteredRecords =
        filterAttendanceRecords(
            records
        );

    renderAttendanceRecords(
        filteredRecords
    );

    const filterTime =
        performance.now() -
        startTime;

    console.info(
        `Filtered ${filteredRecords.length.toLocaleString()} records in ${filterTime.toFixed(2)} ms`
    );
}


/* =====================================================
   LOADING
   ===================================================== */

function showLoadingState() {
    attendanceGrid.innerHTML = "";

    attendanceGrid.setAttribute(
        "aria-busy",
        "true"
    );

    const loadingWrapper =
        document.createElement("div");

    loadingWrapper.className =
        "loading-state";

    const spinner =
        document.createElement("div");

    spinner.className =
        "loading-spinner";

    spinner.setAttribute(
        "aria-hidden",
        "true"
    );

    const loadingText =
        document.createElement("span");

    loadingText.textContent =
        "Loading attendance data...";

    loadingWrapper.appendChild(
        spinner
    );

    loadingWrapper.appendChild(
        loadingText
    );

    attendanceGrid.appendChild(
        loadingWrapper
    );

    resultsCount.textContent =
        "Loading attendance records...";

    noResults.hidden = true;
}


/* =====================================================
   ERROR
   ===================================================== */

function showErrorState(error) {
    attendanceGrid.innerHTML = "";

    attendanceGrid.setAttribute(
        "aria-busy",
        "false"
    );

    const errorMessage =
        document.createElement("p");

    errorMessage.className =
        "no-results";

    errorMessage.textContent =
        "Unable to load attendance data. Please try again.";

    attendanceGrid.appendChild(
        errorMessage
    );

    resultsCount.textContent =
        "Attendance data could not be loaded.";

    noResults.hidden = true;

    console.error(
        "Application error:",
        error
    );

    showToast(
        "Unable to load attendance data.",
        "error",
        5000
    );
}


/* =====================================================
   DAY FILTER
   ===================================================== */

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

        dayFilter.appendChild(option);
    }
}


/* =====================================================
   SEARCH
   ===================================================== */

let searchDebounceTimer;

function handleSearchInput(
    attendanceRecords
) {
    const originalValue =
        String(
            studentSearch.value ?? ""
        );

    if (
        originalValue.length >
        MAX_SEARCH_LENGTH
    ) {
        studentSearch.value =
            originalValue.slice(
                0,
                MAX_SEARCH_LENGTH
            );

        showToast(
            `Search limited to ${MAX_SEARCH_LENGTH} characters.`,
            "info",
            2500
        );
    }

    window.clearTimeout(
        searchDebounceTimer
    );

    searchDebounceTimer =
        window.setTimeout(() => {
            applyFilters(
                attendanceRecords
            );
        }, SEARCH_DEBOUNCE_MS);
}


/* =====================================================
   STATUS
   ===================================================== */

function handleStatusChange(
    attendanceRecords
) {
    const safeStatus =
        getSafeStatus(
            statusFilter.value
        );

    statusFilter.value =
        safeStatus;

    applyFilters(
        attendanceRecords
    );
}


/* =====================================================
   DAY
   ===================================================== */

function handleDayChange(
    attendanceRecords
) {
    const safeDay =
        getSafeDay(
            dayFilter.value
        );

    dayFilter.value =
        safeDay;

    applyFilters(
        attendanceRecords
    );
}


/* =====================================================
   REPORT
   ===================================================== */

function setupReportButton(
    attendanceRecords
) {
    reportButton.addEventListener(
        "click",
        () => {
            const studentCount =
                Math.ceil(
                    attendanceRecords.length /
                    TOTAL_DAYS
                );

            showToast(
                `Attendance report generated for ${studentCount.toLocaleString()} students and ${TOTAL_DAYS} days.`,
                "success",
                4500
            );
        }
    );
}


/* =====================================================
   INITIALIZE
   ===================================================== */

async function initializeApp() {
    showLoadingState();

    populateDayFilter();

    restoreSavedState();

    showToast(
        `Loading ${TOTAL_RECORDS.toLocaleString()} attendance records...`,
        "info",
        2500
    );

    try {
        const fetchResult =
            await fetchStudentData();

        const dataset =
            createAttendanceDataset(
                fetchResult.data
            );

        const attendanceRecords =
            dataset.records;

        updateDashboard(
            attendanceRecords
        );

        studentSearch.addEventListener(
            "input",
            () =>
                handleSearchInput(
                    attendanceRecords
                )
        );

        statusFilter.addEventListener(
            "change",
            () =>
                handleStatusChange(
                    attendanceRecords
                )
        );

        dayFilter.addEventListener(
            "change",
            () =>
                handleDayChange(
                    attendanceRecords
                )
        );

        setupReportButton(
            attendanceRecords
        );

        applyFilters(
            attendanceRecords
        );

        attendanceGrid.setAttribute(
            "aria-busy",
            "false"
        );

        console.info(
            "Student Attendance Portal - Day 24 Task 2"
        );

        console.info(
            `Application environment: ${APP_ENV}`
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
            `API fetch time: ${fetchResult.fetchTime.toFixed(2)} ms`
        );

        console.info(
            `Dataset processing time: ${dataset.processingTime.toFixed(2)} ms`
        );

        console.info(
            `Saved bookmarks: ${bookmarkedStudentIds.size}`
        );

        console.info(
            "State persistence: localStorage enabled"
        );

        showToast(
            `Loaded ${attendanceRecords.length.toLocaleString()} records successfully.`,
            "success",
            4000
        );
    } catch (error) {
        showErrorState(error);
    }
}

initializeApp();