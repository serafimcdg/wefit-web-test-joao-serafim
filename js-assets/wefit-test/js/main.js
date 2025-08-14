document.addEventListener('DOMContentLoaded', () => {
    // Mennu
    const grupoBotoes = document.querySelector('.btn-group-vertical');

    grupoBotoes.classList.remove('btn-group-vertical');
    grupoBotoes.classList.add('d-flex', 'flex-wrap', 'align-items-center');

    grupoBotoes.querySelectorAll('button.btn').forEach(botao => {
        botao.classList.add('px-3', 'mb-2', 'mr-2');
    });

    // Header
    const headerCard = document.querySelector('.jumbotron');
    headerCard.classList.add('bg-secondary', 'text-white', 'p-5', 'rounded');
    headerCard.style.textAlign = 'right';

    const tituloPrincipal = headerCard.querySelector('h1');
    tituloPrincipal.classList.add('mb-3', 'text-right');

    const subtitulo = headerCard.querySelector('.lead');
    subtitulo.classList.add('mb-4', 'text-right');
    const linhaSeparadora = headerCard.querySelector('hr');
    linhaSeparadora.classList.add('border-light');

    const paragrafoAposLinha = linhaSeparadora ? linhaSeparadora.nextElementSibling : null;
    paragrafoAposLinha.classList.add('mb-4', 'text-right');


    const botaoCTA = headerCard.querySelector('a.btn');
    botaoCTA.classList.remove('btn-primary');
    botaoCTA.classList.add('btn-success');


    //CARDS
    const orderByCards = Array.from(document.querySelectorAll('.row'))
        .find(linha => linha.querySelectorAll('.col-lg-3 .card').length >= 4);

    const colunasCards = Array.from(orderByCards.querySelectorAll('.col-lg-3'));

    const encontrarColunaPorTitulo = titulo =>
        colunasCards.find(coluna =>
            coluna.querySelector('.card-title')?.textContent.trim().toLowerCase() === titulo.toLowerCase()
        );

    ['Natureza', 'Animais', 'Pessoas', 'Tecnologia']
        .map(encontrarColunaPorTitulo)
        .filter(Boolean)
        .forEach(coluna => orderByCards.appendChild(coluna));

    colunasCards.forEach(coluna => {
        const botaoCard = coluna.querySelector('.btn');
        botaoCard.classList.remove('btn-success');
        botaoCard.classList.add('btn-primary');
    });

    const colunaAnimais = encontrarColunaPorTitulo('Animais');
    const botaoAnimais = colunaAnimais.querySelector('.btn');
    botaoAnimais.classList.remove('btn-primary');
    botaoAnimais.classList.add('btn-success');


    //LISTA
    const selectList = Array.from(document.querySelectorAll('.row'))
        .find(linha => linha.querySelector('h3.display-6')?.textContent.trim().toLowerCase() === 'lista');

    const listaGrupo = selectList?.querySelector('.list-group');
    const etiquetasItens = ['Primeiro item', 'Segundo item', 'Terceiro item', 'Quarto item', 'Quinto item'];

    listaGrupo.querySelectorAll('.list-group-item').forEach(li => li.classList.remove('active'));

    for (let i = listaGrupo.children.length; i < 5; i++) {
        const novoItem = document.createElement('li');
        novoItem.className = 'list-group-item';
        novoItem.textContent = etiquetasItens[i];
        listaGrupo.appendChild(novoItem);
    }

    const todosItens = listaGrupo.querySelectorAll('.list-group-item');
    todosItens.forEach((li, i) => (li.textContent = etiquetasItens[i]));
    if (todosItens[3]) todosItens[3].classList.add('active');


});
