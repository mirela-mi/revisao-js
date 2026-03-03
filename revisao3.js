function validarSenha(senha) {
    if (senha.length > 8) {
        return "Senha válida";
    } else {
        return "Senha muito curta";
    }
}


console.log(validarSenha("12345678"));
console.log(validarSenha("123456789"));