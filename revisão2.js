let produtos = ['Feijão', 'Arroz', 'Abacate', 'Amora', 'Churrasco'];

console.log('Todos os produtos:');
console.log(produtos);

console.log("produtos que começam com A:");

for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].startsWith("A")) {
        console.log(produtos[i]);
    }
};