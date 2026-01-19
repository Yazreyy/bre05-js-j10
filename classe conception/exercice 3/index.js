class Bank {
    countNumber;
    solde;
    operation;

    constructor(countNumber, solde, operation){
        this.countNumber = countNumber;
        this.solde = solde;
        this.operation = operation;
    }
    deposer(montant){
    this.solde += montant;
    this.operation.push("Depot de" + montant +" euros");
    }

    retirer(montant){
        if(this.solde >= montant){
            this.solde -=montant;
            this.operation.push("retrait de " + montant + " euros")
        	} else {
            console.log("solde insuffisant")
        }

    }
        verifierOperation(){
            return this.operation;
        }
    }
    let account = new Bank ("FR056" , 30 , []);
    console.log(account.solde);
    account.deposer(20);
    account.retirer(10);
    console.log(account.solde);
    console.log(account.verifierOperation());