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

function addStudent(newStudent:student):void{
    Student.push(newStudent);
   

}

function deleteStudent(id: number):void {
   
   Student= Student.filter(student=>student.id !==3);
   

}

addStudent({
    id:5,
    name: "John",
    age: 23,
    score: 90
   })

   deleteStudent(3);

console.log(Student);

