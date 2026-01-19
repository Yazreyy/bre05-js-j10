class Book {
    title;
    author;
    publicationDate;
    pages;
    copy;

    constructor(title, author, publicationDate, pages, copy){
        this.title = title;
        this.author = author;
        this.publicationDate = publicationDate;
        this.pages = pages;
        this.copy = copy;  
    }

    getEstDisponible(){
        if(this.copy >= 1){
            return true;
        	} else {
            return false;
        }
    }

}
let livre = new Book ("Harry Potter" , "JK Rowling" , 1998, 300 , 5);
console.log(livre.getEstDisponible());