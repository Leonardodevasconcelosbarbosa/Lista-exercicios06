const numeros = [];

// Lê 5 números e armazena no array
for (var i = 0; i < 5; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

// Inicializa maior e menor com o primeiro elemento do array
var maior = numeros[0];
var menor = numeros[0];

// Percorre o array para encontrar maior e menor
for (var i = 1; i < numeros.length; i++) {
    if (numeros[i] > maior) {
        maior = numeros[i];
    }
    if (numeros[i] < menor) {
        menor = numeros[i];
    }
}

alert("O maior número digitado é: " + maior);
alert("O menor número digitado é: " + menor);
