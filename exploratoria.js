let usuario = {
    nome: "Mirela Lima",
    idade: 20,
    email: "miih@email.com",
    ativo: true
};

console.log("Nome:", usuario.nome);
console.log("Email:", usuario.email);

if (usuario.idade >= 18) {
    console.log("Usuário é maior de idade.");
} else {
    console.log("Usuário é menor de idade.");
};