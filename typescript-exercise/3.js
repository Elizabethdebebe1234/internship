"use strict";
const students = [
    { name: "Eliza", score: 95 },
    { name: "Sara", score: 75 },
    { name: "Abebe", score: 45 },
    { name: "Mimi", score: 88 }
];
function findTopStudents(students) {
    return students.filter(student => student.score > 80);
}
console.log(findTopStudents(students));
