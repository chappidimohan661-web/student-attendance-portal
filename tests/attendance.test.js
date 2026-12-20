import { describe, expect, test } from "vitest";

const TOTAL_STUDENTS = 3000;
const TOTAL_DAYS = 15;
const TOTAL_RECORDS = TOTAL_STUDENTS * TOTAL_DAYS;

function generateAttendanceRecords() {
    const records = [];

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

    return records;
}

describe("Student Attendance Portal", () => {

    test("generates exactly 45,000 attendance records", () => {
        const records = generateAttendanceRecords();

        expect(records).toHaveLength(TOTAL_RECORDS);
    });


    test("creates valid student IDs", () => {
        const records = generateAttendanceRecords();

        expect(records[0].studentId).toBe("STU-0001");
        expect(records[14].studentId).toBe("STU-0001");
        expect(records[15].studentId).toBe("STU-0002");
    });


    test("creates valid attendance statuses", () => {
        const records = generateAttendanceRecords();

        const validStatuses = ["Present", "Absent"];

        records.forEach((record) => {
            expect(validStatuses).toContain(record.status);
        });
    });


    test("creates attendance days from 1 to 15", () => {
        const records = generateAttendanceRecords();

        expect(records[0].day).toBe(1);
        expect(records[14].day).toBe(15);
        expect(records[15].day).toBe(1);
    });


    test("creates unique record IDs", () => {
        const records = generateAttendanceRecords();

        const ids = new Set(
            records.map((record) => record.id)
        );

        expect(ids.size).toBe(TOTAL_RECORDS);
    });

});