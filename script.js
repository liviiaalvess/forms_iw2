function pegarDadosFormulario(event) {

    // Impede a página de recarregar
    event.preventDefault();

    // Pega o formulário
    const formulario = event.target;

    // Transforma os dados do formulário em um objeto
    const dados = Object.fromEntries(new FormData(formulario));

    console.log("Objeto criado:");
    console.log(dados);

    console.log("Nome:", dados.nome);
    console.log("E-mail:", dados.email);
    console.log("Idade:", dados.idade);
    console.log("Cidade:", dados.cidade);
    console.log("Filme:", dados.filme);
    console.log("Série:", dados.serie);
    console.log("Hobby:", dados.hobby);

    // Mostra uma mensagem na página
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <h2>Formulário enviado!</h2>
        <p><strong>Nome:</strong> ${dados.nome}</p>
        <p><strong>E-mail:</strong> ${dados.email}</p>
        <p><strong>Idade:</strong> ${dados.idade}</p>
        <p><strong>Cidade:</strong> ${dados.cidade}</p>
        <p><strong>Filme favorito:</strong> ${dados.filme}</p>
        <p><strong>Série favorita:</strong> ${dados.serie}</p>
        <p><strong>Hobby:</strong> ${dados.hobby}</p>
    `;

} // ← ESSA CHAVE ESTAVA FALTANDO


// Pega o formulário pelo ID
const formulario = document.getElementById("meuFormulario");

// Cria o EVENT LISTENER
formulario.addEventListener("submit", pegarDadosFormulario);