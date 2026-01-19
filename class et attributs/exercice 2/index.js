class User {
    firstName;
    lastName;
    grades;

    constructor (firstName, lastName, grades){
        this.firstName = firstName;
        this.lastName = lastName;
        this.grades = grades;
    }

}
 let user1 = new User ("Mari" , "Doucet" , [13,12,15])
    let user2 = new User ("Hugues" , "Froger" , [14,11,17,13])

    console.log(user1.grades.length);
    console.log(user2.grades.length);