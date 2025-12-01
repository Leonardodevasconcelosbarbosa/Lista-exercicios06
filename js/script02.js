const numeros = [];
var soma = 0;

// Lê 10 números e armazena no array
for (var i = 0; i < 10; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

// Calcula a soma
for (var i = 0; i < numeros.length; i++) {
    soma += numeros[i];
}

alert("A soma dos 10 números é: " + soma);
