const prompt = require('prompt-sync')();
array = [] ;

for (i = 0 ; i < 10 ; i++) {
    let n = Number(prompt('Entrer un nombre n : '));
    array.push(n);
}

function compterOccurrences(array) {
    let c = Number(prompt('Entrer le nombre vous vouler rechercher : '));
    let index = array.filter(n => n === c ).length; 

    console.log(`Le nombre entree apparaît dans le tableau ${index} fois .`);
        
}compterOccurrences(array); 
