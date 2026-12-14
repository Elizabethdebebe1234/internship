function calculateGrade (name: string, x: number): string {

 
       if (100>x && x>90) 
        return ('A');
        else if (90>=x && x>80)
        return ('B');
        else if (x>70) 
        return ('C');
        else if (69>=x && x>50)           
        return ('D');
        else 
        return ('F');
    
}

console.log(calculateGrade("Eliza", 95));
console.log(calculateGrade("Sara", 75));
console.log(calculateGrade("Abebe", 40));
console.log(calculateGrade("John", 105));