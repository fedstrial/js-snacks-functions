/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = 'javascript';

// Dichiara la funzione qui.

const getVocals = string => {
    let vocalsNum = 0;
    const stringchars = string.split("");
    const vocals = ['a', 'e', 'i', 'o', 'u'];

    for (let i = 0; i < stringchars.length; i++) {
        let foundChar = false;

        for (let j = 0; j < vocals.length && !foundChar; j++) {
            if (stringchars[i] === vocals[j]) {
                vocalsNum++;
                foundChar = true;
            }
        }
    }

    return vocalsNum;
}

// Invoca la funzione qui e stampa il risultato in console

console.log(getVocals(word));

//Risultato atteso se si passa 'javascript': 3 (a, a, i)