const numeros = [];

// Lê 5 números e armazena no array
for (var i = 0; i < 5; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

var somaPares = 0;
var contadorPares = 0;
var somaImpares = 0;
var contadorImpares = 0;

// Percorre o array e separa pares e ímpares
for (var i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        somaPares += numeros[i];
        contadorPares++;
    } else {
        somaImpares += numeros[i];
        contadorImpares++;
    }
}

// Calcula médias
const mediaPares = contadorPares > 0 ? somaPares / contadorPares : 0;
const mediaImpares = contadorImpares > 0 ? somaImpares / contadorImpares : 0;

alert("Média dos números pares: " + mediaPares);
alert("Média dos números ímpares: " + mediaImpares);
