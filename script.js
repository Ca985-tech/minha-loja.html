// Contador de itens no carrinho
let itensNoCarrinho = 0;

function adicionarAoCarrinho(nomeDoProduto) {
    itensNoCarrinho = itensNoCarrinho + 1;
    document.getElementById("contador-carrinho").textContent = itensNoCarrinho;
    alert(nomeDoProduto + " foi guardado no seu carrinho!");
}