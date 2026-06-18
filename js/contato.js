// Captura dos elementos do DOM de forma semântica
const form = document.getElementById('formCadastro');
const painel = document.getElementById('painelResultado');

// Evento disparado ao enviar o formulário
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede a página de recarregar e perder os dados

    // Captura dos valores dos 5 tipos de entradas diferentes
    const nome = document.getElementById('txtNome').value;
    const email = document.getElementById('txtEmail').value;
    const livros = document.getElementById('numLivros').value;
    const data = document.getElementById('dateInicio').value;
    const categoria = document.getElementById('txtCategoria').value;

    // Formata a data para o padrão brasileiro (DD/MM/AAAA)
    const dataFormatada = data.split('-').reverse().join('/');

    // Injeta o conteúdo dinamicamente na seção de resultados usando tags semânticas (article)
    painel.innerHTML = `
        <h3>Dados Recebidos com Sucesso:</h3>
        <article>
            <p><strong>Nome Cadastrado:</strong> ${nome}</p>
            <p><strong>E-mail:</strong> ${email}</p>
            <p><strong>Quantidade de Livros:</strong> ${livros}</p>
            <p><strong>Data de Estreia:</strong> ${dataFormatada}</p>
            <p><strong>Categoria:</strong> ${categoria}</p>
        </article>
    `;
});

// Evento disparado ao clicar no botão "Limpar" (reseta o painel visual também)
document.getElementById('btnLimpar').addEventListener('click', function() {
    painel.innerHTML = `
        <h3>Dados Recebidos com Sucesso:</h3>
        <p>Preencha e envie o formulário acima para ver o resultado dinâmico aqui.</p>
    `;
});