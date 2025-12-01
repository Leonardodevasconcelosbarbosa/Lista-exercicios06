const nomes = [];

// Lê 5 nomes e armazena no array
for (var i = 0; i < 5; i++) {
    nomes.push(prompt("Digite o " + (i + 1) + "º nome:"));
}

// Ordena o array em ordem alfabética
nomes.sort();

alert("Nomes em ordem alfabética:");
alert(nomes);
