/**
 * Common GPA Calculation logic for Pakistani Universities (HEC standard)
 * A = 4.0, A- = 3.67, B+ = 3.33, B = 3.0, B- = 2.67, C+ = 2.33, C = 2.0, D+ = 1.33, D = 1.0, F = 0
 */

export const gradePoints = {
    'A': 4.0,
    'A-': 3.67,
    'B+': 3.33,
    'B': 3.0,
    'B-': 2.67,
    'C+': 2.33,
    'C': 2.0,
    'C-': 1.67,
    'D+': 1.33,
    'D': 1.0,
    'F': 0.0
};

export const calculateGpa = (courses) => {
    let totalPoints = 0;
    let totalCredits = 0;

    courses.forEach(course => {
        if (course.grade && course.credits && gradePoints[course.grade] !== undefined) {
            const credits = parseFloat(course.credits);
            totalPoints += gradePoints[course.grade] * credits;
            totalCredits += credits;
        }
    });

    if (totalCredits === 0) return 0.00;
    return (totalPoints / totalCredits).toFixed(2);
};
