class User {
    firstName;
    lastName;
    dateOfBirth;


    constructor(firstName, lastName, dateOfBirth){
        this.firstName = firstName;
        this.lastName = lastName;
        this.dateOfBirth = dateOfBirth;
    }

    getIntroduce(){
        return`${this.firstName} ${this.lastName} ${this.dateOfBirth}`
    }

    
}
let user1 = new User ("Hugues" , "Froger" , "18 mars 1992");
console.log(user1.getIntroduce());