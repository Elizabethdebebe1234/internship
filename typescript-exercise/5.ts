interface student {
    id: number,
    name: string,
    age: number,
    score: number,
}

let Student: student[] = [
    { id: 1, name: "Eliza", age: 20, score: 95 },
    { id: 2, name: "Sara", age: 22, score: 75 },
    { id: 3, name: "Abebe", age: 25, score: 45 },
    { id: 4, name: "Mimi", age: 21, score: 88 }
];

function findStudentById(id: number): student | undefined {
    return Student.find(Student => Student.id === id);
    
}



console.log(findStudentById(2));
console.log(findStudentById(10));