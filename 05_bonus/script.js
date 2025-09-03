/* Scrivi una funzione che accetti una stringa contenente un nome e restituisca un saluto seguito dal nome fornito. 
Il saluto deve essere :
buongiorno se è mattina (fino alle 13), 
buon pomeriggio se è pomeriggio (fino alle 17) 
e buonasera se è sera (oltre le 17)
*/

const name = 'Mario';

// Dichiara la funzione qui.

const greeting = (name) => {
    let message = "";
    const time = new Date().getHours();

    if (time >= 13 && time <= 17) {
        message = "Buon pomeriggio"
    } else if (time < 13) {
        message = "Buongiorno"
    } else {
        message = "Buonasera"
    }

    return `${message} ${name}`
}

// Invoca la funzione qui e stampa il risultato in console

console.log(greeting("Mario", 12));

//Risultato atteso se si passa 'Mario' alle 18: // Buonasera Mario.