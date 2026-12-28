import { describe, it, expect } from "vitest";


// =====================================================
// DAY 22 - TASK 1
// ASYNCHRONOUS FETCH OPERATIONS TESTS
// =====================================================

const TOTAL_RECORDS = 50000;
const TOTAL_DAYS = 15;


// =====================================================
// TEST DATA GENERATOR
// =====================================================

function createAttendanceDataset(apiData) {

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

    return records;
}


// =====================================================
// DAY 22 TESTS
// =====================================================

describe(
    "Day 22 - Asynchronous Attendance Data",
    () => {

        it(
            "generates exactly 50,000 attendance records",
            () => {

                const apiData = {
                    results: [
                        {
                            id: 1,
                            name: "Rick Sanchez"
                        },
                        {
                            id: 2,
                            name: "Morty Smith"
                        }
                    ]
                };

                const records =
                    createAttendanceDataset(
                        apiData
                    );

                expect(
                    records.length
                ).toBe(50000);
            }
        );


        it(
            "creates valid student IDs",
            () => {

                const apiData = {
                    results: [
                        {
                            id: 1,
                            name: "Rick Sanchez"
                        }
                    ]
                };

                const records =
                    createAttendanceDataset(
                        apiData
                    );

                expect(
                    records[0].studentId
                ).toBe("STU-00001");

                expect(
                    records[49999].studentId
                ).toBe("STU-50000");
            }
        );


        it(
            "creates attendance days from 1 to 15",
            () => {

                const apiData = {
                    results: [
                        {
                            id: 1,
                            name: "Rick Sanchez"
                        }
                    ]
                };

                const records =
                    createAttendanceDataset(
                        apiData
                    );

                const days =
                    records.map(
                        (record) =>
                            record.day
                    );

                expect(
                    Math.min(...days)
                ).toBe(1);

                expect(
                    Math.max(...days)
                ).toBe(15);
            }
        );


        it(
            "creates only Present or Absent statuses",
            () => {

                const apiData = {
                    results: [
                        {
                            id: 1,
                            name: "Rick Sanchez"
                        },
                        {
                            id: 2,
                            name: "Morty Smith"
                        }
                    ]
                };

                const records =
                    createAttendanceDataset(
                        apiData
                    );

                const validStatuses =
                    records.every(
                        (record) =>
                            record.status === "Present" ||
                            record.status === "Absent"
                    );

                expect(
                    validStatuses
                ).toBe(true);
            }
        );


        it(
            "throws an error when API returns no records",
            () => {

                const apiData = {
                    results: []
                };

                expect(
                    () =>
                        createAttendanceDataset(
                            apiData
                        )
                ).toThrow(
                    "API returned no usable records."
                );
            }
        );


        it(
            "handles missing API results safely",
            () => {

                const apiData = {};

                expect(
                    () =>
                        createAttendanceDataset(
                            apiData
                        )
                ).toThrow(
                    "API returned no usable records."
                );
            }
        );


        it(
            "cycles through API records for large datasets",
            () => {

                const apiData = {
                    results: [
                        {
                            id: 1,
                            name: "Rick Sanchez"
                        },
                        {
                            id: 2,
                            name: "Morty Smith"
                        }
                    ]
                };

                const records =
                    createAttendanceDataset(
                        apiData
                    );

                expect(
                    records[0].name
                ).toBe("Rick Sanchez");

                expect(
                    records[1].name
                ).toBe("Morty Smith");

                expect(
                    records[2].name
                ).toBe("Rick Sanchez");

                expect(
                    records[49999].name
                ).toBe("Morty Smith");
            }
        );


        it(
            "keeps every generated record structurally valid",
            () => {

                const apiData = {
                    results: [
                        {
                            id: 1,
                            name: "Rick Sanchez"
                        }
                    ]
                };

                const records =
                    createAttendanceDataset(
                        apiData
                    );

                const valid =
                    records.every(
                        (record) =>
                            typeof record.id === "number" &&
                            typeof record.studentId === "string" &&
                            typeof record.name === "string" &&
                            typeof record.day === "number" &&
                            typeof record.status === "string" &&
                            typeof record.sourceId === "number"
                    );

                expect(
                    valid
                ).toBe(true);
            }
        );

    }
);