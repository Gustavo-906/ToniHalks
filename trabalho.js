let carrinho = [];

function adicionarCarrinho(event) {
    const produto = event.target.closest("section");
    const nome = produto.querySelector("h2").innerText;
    const precoTexto = produto.querySelector("p").innerText;
    const preco = parseFloat(precoTexto.replace("Preço: R$", "").replace(",", "."));

    carrinho.push({ nome, preco });
    alert(`${nome} adicionado ao carrinho!`);
    atualizarContador();
}

function abrirCarrinho() {
    let modal = document.getElementById("carrinho-modal");
    if (!modal) {
        criarModalCarrinho(); // cria se ainda não foi criado
        modal = document.getElementById("carrinho-modal");
    }

    modal.style.display = "block";

    const lista = document.getElementById("lista-carrinho");
    const totalSpan = document.getElementById("total-carrinho");
    lista.innerHTML = "";

    let total = 0;
    carrinho.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `${item.nome} - R$ ${item.preco.toFixed(2).replace(".", ",")} 
            <button onclick="removerDoCarrinho(${index})">❌ Excluir</button>`;
        lista.appendChild(li);
        total += item.preco;
    });

    totalSpan.innerText = `Total: R$ ${total.toFixed(2).replace(".", ",")}`;
}

function removerDoCarrinho(index) {
    // Remove o item do carrinho com o índice correspondente
    carrinho.splice(index, 1);
    alert("Produto removido do carrinho!");
    atualizarContador();
    abrirCarrinho(); // Atualiza o carrinho no modal
}

function fecharCarrinho() {
    const modal = document.getElementById("carrinho-modal");
    if (modal) modal.style.display = "none";
}

function limparCarrinho() {
    carrinho = [];
    atualizarContador();
    abrirCarrinho();
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let mensagem = "Compra finalizada com sucesso!\n\nItens:\n";
    let total = 0;

    carrinho.forEach(item => {
        mensagem += `- ${item.nome} | R$ ${item.preco.toFixed(2).replace(".", ",")}\n`;
        total += item.preco;
    });

    mensagem += `\nTotal: R$ ${total.toFixed(2).replace(".", ",")}`;

    alert(mensagem);
    carrinho = [];
    atualizarContador();
    fecharCarrinho();
}

function filtrarProdutos() {
    const termo = document.getElementById("buscar").value.toLowerCase();
    const produtos = document.querySelectorAll(".container section");

    produtos.forEach(produto => {
        const nome = produto.querySelector("h2").innerText.toLowerCase();
        produto.style.display = nome.includes(termo) ? "block" : "none";
    });
}

function mostrarTodos() {
    const produtos = document.querySelectorAll(".container section");
    document.getElementById("buscar").value = "";

    produtos.forEach(produto => {
        produto.style.display = "block";
    });
}

function atualizarContador() {
    const contador = document.getElementById("contador-carrinho");
    if (contador) {
        contador.innerText = carrinho.length;
    }
}

function criarModalCarrinho() {
    const modal = document.createElement("div");
    modal.id = "carrinho-modal";
    modal.className = "carrinho-modal";
    modal.innerHTML = `
        <h2>Carrinho</h2>
        <ul id="lista-carrinho"></ul>
        <p id="total-carrinho">Total: R$ 0,00</p>
        <button onclick="limparCarrinho()">🧹 Limpar Carrinho</button>
        <button onclick="finalizarCompra()">✅ Finalizar Compra</button>
        <button onclick="fecharCarrinho()">❌ Fechar</button>
    `;
    document.body.appendChild(modal);
}
function filtrarPorCategoria() {
    const categoriaSelecionada = document.getElementById("filtro-categoria").value;
    const produtos = document.querySelectorAll(".container section");

    produtos.forEach(produto => {
        if (categoriaSelecionada === "todos") {
            produto.style.display = "block";
        } else {
            if (produto.classList.contains(categoriaSelecionada)) {
                produto.style.display = "block";
            } else {
                produto.style.display = "none";
            }
        }
    });
}
