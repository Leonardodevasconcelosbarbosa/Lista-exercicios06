const numeros = [];
var contadorPositivos = 0;

// Lê 10 números e armazena no array
for (var i = 0; i < 10; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

// Percorre o array e conta os números positivos
for (var i = 0; i < numeros.length; i++) {
    if (numeros[i] > 0) {
        contadorPositivos++;
    }
}

alert("Quantidade de números positivos: " + contadorPositivos);
