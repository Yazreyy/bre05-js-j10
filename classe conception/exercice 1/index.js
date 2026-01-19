class Etudiant {
    firstName;
    lastName;
    noteMaths;
    noteFrances;
    noteAnglais;


    constructor(firstName, lastName, noteMaths, noteFrances, noteAnglais){
        this.firstName = firstName;
        this.lastName = lastName;
        this.noteMaths = noteMaths;
        this.noteFrances = noteFrances;
        this.noteAnglais = noteAnglais;
    }

      getAveragemaths(){
        let sums = 0;
        for(let noteMath of this.noteMaths){
            sums += noteMath
        }
    return sums / this.noteMaths.length;
}
      getAveragefrances(){
        let sums = 0;
        for(let noteFrance of this.noteFrances){
            sums += noteFrance
        }
    return sums / this.noteFrances.length;
}
      
      getAverageanglais(){
        let sums = 0;
        for(let noteAnglai of this.noteAnglais){
            sums += noteAnglai
        }
        return sums / this.noteAnglais.length;

      }
       getAverageTotal(){
        return (this.getAveragemaths()) + (this.getAveragefrances()) + (this.getAverageanglais())/3;
       }

       getMeilleurenote(){
        let maths = this.getAveragemaths();
        let francais = this.getAveragefrances();
        let anglais = this.getAverageanglais();

        if(maths >= francais && maths >= anglais){
            return "maths";
        } else if (francais >= anglais){
            return "francais";
        	} else {
            return "anglais"
        }
       }
}

let etudiant1 = new Etudiant ("Marlonn" , "Gillet" , [12,13,15], [12,10,16], [15,17,15]);
console.log(etudiant1.getAveragemaths());
console.log(etudiant1.getAveragefrances());
console.log(etudiant1.getAverageanglais()); 
console.log(etudiant1.getAverageTotal());   
console.log(etudiant1.getMeilleurenote());    
