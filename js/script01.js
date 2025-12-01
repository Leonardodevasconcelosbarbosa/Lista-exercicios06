const numeros = [];

// Lê 5 números e armazena no array
for (var i = 0; i < 5; i++) {
    numeros.push(parseInt(prompt("Digite o " + (i + 1) + "º número:")));
}

// Exibe os números na ordem inversa
alert("Números na ordem inversa:");
for (var i = numeros.length - 1; i >= 0; i--) {
    alert(numeros[i]);
}
