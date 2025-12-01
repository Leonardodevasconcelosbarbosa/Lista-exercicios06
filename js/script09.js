const numeros = [];
var contadorPositivos = 0;
var contadorNegativos = 0;

// Lê 10 números e armazena no array
for (var i = 0; i < 10; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

// Percorre o array e conta positivos e negativos
for (var i = 0; i < numeros.length; i++) {
    if (numeros[i] > 0) {
        contadorPositivos++;
    } else if (numeros[i] < 0) {
        contadorNegativos++;
    }
}

alert("Quantidade de números positivos: " + contadorPositivos);
alert("Quantidade de números negativos: " + contadorNegativos);
