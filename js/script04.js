const numeros = [];
var contadorPares = 0;

// Lê 5 números e armazena no array
for (var i = 0; i < 5; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

// Percorre o array e conta os números pares
for (var i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        contadorPares++;
    }
}

alert("Quantidade de números pares: " + contadorPares);
