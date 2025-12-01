const numeros = [];
var somaPositivos = 0;
var somaNegativos = 0;

// Lê 10 números e armazena no array
for (var i = 0; i < 10; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

// Percorre o array e soma positivos e negativos
for (var i = 0; i < numeros.length; i++) {
    if (numeros[i] > 0) {
        somaPositivos += numeros[i];
    } else if (numeros[i] < 0) {
        somaNegativos += numeros[i];
    }
}

alert("Soma dos números positivos: " + somaPositivos);
alert("Soma dos números negativos: " + somaNegativos);
