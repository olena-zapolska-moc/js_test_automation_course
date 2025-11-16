const student = [];
function addStudent (name, age, grade, subjects, isActive) {
    student.push ({name, age, grade, subjects, isActive});
}
addStudent ('Mike', 29, 12, ['Math', 'History'], true)

student[0].subjects.push ('Economy');


function changeGrade (newGrade) {
    student[0].grade = newGrade
}
changeGrade (11)

addStudent ('Ellie', 27, 12, ['English', 'Ukrainian', 'Art'], true)
console.log(student)

function compare (student1, student2) {
    if (student1.age > student2.age) {
        console.log(`${student1.name}  is older than ${student2.name}`)
    }
    else if (student1.age < student2.age) {
        console.log(`${student1.name} is younger than ${student2.name}`)
    }
    else {
        console.log(`${student1.name} and ${student2.name} are the same age.`)
    }
}
compare (student[0], student[1])
