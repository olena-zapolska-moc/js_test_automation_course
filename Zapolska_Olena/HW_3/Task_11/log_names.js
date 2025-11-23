const logNames = users => {
    users.forEach(user => {
        console.log(`${user.firstName} ${user.lastName}`)
    })
}

//Don`t modify
const randomUsers = [{
    id: 1,
    firstName: "Nick",
    lastName: "Mold"
}, {
    id:2,
    firstName: "Marta",
    lastName: "Zald"
}];

logNames(randomUsers);