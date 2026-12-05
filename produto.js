const pocoes = [
    {
        nome: "Foice das Sombras",
        raridade: "Lendário",
        classe: "lendario",
        preco: "2000 ouros",
        imagem: "foice das sombras.jpg",
        descricao: "Uma foice envolta em sombras, feita para guerreiros que enfrentam perigos nas trevas.",
        ingredientes: "Não informado.",
        efeitos: "Não informado."
    },
    {
        nome: "Elmo Sombrio",
        raridade: "Raro",
        classe: "raro",
        preco: "10 ouros",
        imagem: "elmo sombrio.jpg",
        descricao: "Um elmo sombrio que protege a cabeça de quem se aventura por terras perigosas.",
        ingredientes: "Não informado.",
        efeitos: "Não informado."
    },
    {
        nome: "Cajado das Trevas",
        raridade: "Épico",
        classe: "epico",
        preco: "10 ouros",
        imagem: "cajado das trevas.jpg",
        descricao: "Um cajado misterioso, associado às artes mágicas das trevas.",
        ingredientes: "Não informado.",
        efeitos: "Não informado."
    },
    {
        nome: "Poção de Energia",
        raridade: "Comum",
        classe: "comum",
        preco: "15 ouros",
        imagem: "poção de energia.jpg",
        descricao: "Uma poção para aventureiros que precisam recuperar as energias durante a jornada.",
        ingredientes: "Não informado.",
        efeitos: "Não informado."
    }
];

let atual = Number (new URLSearchParams(window.location.search).get)("id") || 0;

function mostrarProduto (){
    const produto = pocoes [atual];

    document.getElementById ("produto-nome").textContent = produto.nome
    document.getElementById ("produto-raridade").textContent = produto.raridade
    document.getElementById ("produto-classe").textContent = produto.classe
    document.getElementById ("produto-preco").textContent = produto.preco
    document.getElementById ("produto-imagem").textContent = produto.imagem
    document.getElementById ("produto-descricao").textContent = produto.descricao
    document.getElementById ("produto-ingredientes").textContent = produto.ingredientes
    document.getElementById ("produto-efeitos").textContent = produto.efeitos

    const raridade = document.getElementById("produto-raridade");

    raridade.textContent = produto.raridade;
    raridade.className = "raridade " + produto.classe;
    
}

function trocarProduto(passo) {
    atual = atual + passo;

    if (atual<0){
        atual = produtos.length-1;
    } 
    if (atual >= produtos.length){
        atual = 0
    }

    mostrarProduto();
}

function mostrarAba(idDaAba, botaoClicado) {
    const conteudos = document.querySelectorAll(".conteudo-aba");
    conteudos.forEach(function (conteudo) {
        conteudo.classList.add("escondido");
    });

    const botoes = document.querySelectorAll(".aba");
    botoes.forEach(function (botao) {
        botao.classList.remove("ativa");
    });

    document.getElementById(idDaAba).classList.remove("escondido");
    botaoClicado.classList.add("ativa");
}

mostrarProduto();


