class User {
    firstName;
    lastName;
    frenchGrades;
    mathGrades;

    constructor(firstName, lastName, frenchGrades, mathGrades){
        this.firstName = firstName;
        this.lastName = lastName;
        this.frenchGrades = frenchGrades;
        this.mathGrades = mathGrades;
    }

    getIntroduce(){
        return`${this.firstName} ${this.lastName} ${this.dateOfBirth}`
    }
    
    getAverage(){
        let sums = 0;
        for (let frenchGrade of this.frenchGrades){
            sums += frenchGrade
        }

        for(let mathGrade of this.mathGrades){
            sums += mathGrade
        }

        let totalLength = this.frenchGrades.length + this.mathGrades.length;
        return sums / totalLength;
    }
    
}
let user1 = new User ("Mari" , "Doucet" , [11,17] , [9,7]);
console.log(user1.getAverage());