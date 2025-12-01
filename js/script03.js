const numeros = [];
var soma = 0;

// Lê 7 números e armazena no array
for (var i = 0; i < 7; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

// Calcula a soma
for (var i = 0; i < numeros.length; i++) {
    soma += numeros[i];
}

// Calcula a média
const media = soma / numeros.length;

alert("A média aritmética dos 7 números é: " + media);
