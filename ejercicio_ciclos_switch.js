//Algoritmo para imprimir números del 1 al 10 do while, for, while funcion, tambien usar case breack //
function iterador(ciclo, total) {
    switch (ciclo) {
        case 'for': 
            for (let i = 1; i <= total; i++) {
                console.log(i);
            }
            break;
        case 'while':
            let j = 1;
            while (j <= total) {
                console.log(j);
                j++;
            }
            break;
        case 'do while':
            let k = 1;
            do {
                console.log(k);
                k++;
            }
            while (k <= total);
            break;  
        default:
            console.log("Ciclo no reconocido. Usa 'for', 'while' o 'do while'.");
    }
}

let ciclo = 'do while'; // Cambia a 'for' o 'while' para probar otros ciclos
let total = 10;
iterador(ciclo, total); 



