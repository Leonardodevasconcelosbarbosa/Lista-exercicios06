const numeros = [];

// Lê 10 números e armazena no array
for (var i = 0; i < 10; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

// Ordena o array em ordem crescente
numeros.sort(function(a, b) {
    return a - b;
});

alert("Números em ordem crescente:");
alert(numeros);
