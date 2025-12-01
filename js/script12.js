const numeros = [];

// Lê 5 números e armazena no array
for (var i = 0; i < 5; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

// Ordena o array em ordem decrescente
numeros.sort(function(a, b) {
    return b - a;
});

alert("Números em ordem decrescente:");
alert(numeros);
