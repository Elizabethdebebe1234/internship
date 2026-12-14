type Student = {
    name: string,
    score: number
}
const students: Student[] = [
    { name: "Eliza", score: 95 },
    { name: "Sara", score: 75 },
    { name: "Abebe", score: 45 },
    { name: "Mimi", score: 88 }
];

function findTopStudents(students:Student[]):Student[] {

    return students.filter(student => student.score > 80);
}

console.log(findTopStudents(students));