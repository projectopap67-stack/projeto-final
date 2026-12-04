//variável imutável que procura um elemnto com id específico dentro da tela
const livro = document.getElementById("livro");//doc represeta a pagina inteira
let historiaAtual = 0; //qual história está aberta
let paginaAtual = 0; //qual pagianestá aberta dessa história
// trocar de ecrã(função)
function mostrarTela(id) {
    document.querySelectorAll(".tela").forEach((tela) => {
     tela.classList.toggle("ativa", tela.id == id); 
    });
}

//bloco de código que só roda ao ser chamado(é função)
function abrirLivro(destino){// dest é um valor recebido(no caso recebe hist ou capi)
    if (destino === "historia") {
        abrirHistoria(0);
    } else {
        mostrarTela("tela-menu")
    }
      livro.classList.add("aberto");//acrescente a classe aberto ao main, para que o css faça a animação(classe passa a ser livro aberto)
}

function fecharLivro(){//inverso da função abrir
    livro.classList.remove("aberto");//retira a classe aberto, e faz com que voltemos a capa
}
//menu: criar cartões os cartões apartir dos dados
function criarCartoes() {
    const lista = document.getElementById("lista-historias");

    historias.forEach((historia, indice) => {
        const cartao = document.createElement("button");
        cartao.className ="cartao"
        cartao.innerHTML =
        `<span class="cartao__emoji">${historia.emoji}</span>` +
        `<span class="cartao__titulo">${historia.titulo}</span>`;
        cartao.addEventListener("click", () => abrirHistoria(indice));
        lista.appendChild(cartao);
    });
}

//paginas de uma história
function abrirHistoria(indice) {
    historiaAtual = indice;
    paginaAtual = 0;
    mostrarPagina();
    mostrarTela("tela-pagina");
}

//função mostrar pagina
function mostrarPagina() {
    const historia = historias[historiaAtual];
    const total = historia.paginas.length;

    document.getElementById("pagina-arte").textContent = historia.emoji;
    document.getElementById("pagina-titulo").textContent = historia.titulo;
    document.getElementById("pagina-texto").textContent = historia.paginas[paginaAtual];
    document.getElementById("pagina-indicador").textContent = `${paginaAtual + 1}/${total}`;
    
    document.getElementById("btn-anterior").disabled = paginaAtual === 0;
}

//função pagina seguinte
function paginaSeguinte() {
    const total = historias[historiaAtual].paginas.length;
    if (paginaAtual < total - 1) {
        paginaAtual++;
        mostrarPagina();
    } else {
        mostrarTela("tela-fim");
    }
}
//função pagaina anterior
function paginaAnterior() {
    if (paginaAtual > 0) {
        paginaAtual--;
        mostrarPagina();
    }
}
//                                  ad. um evento ou react ao ser clicado
document.getElementById("btn-abrir").addEventListener("click", (evento) => {//procura e pega um elemento da pag, pelo seu id
     evento.preventDefault();//cancela o comportamento que é comum do link(saltar para #, que é o topo da tela)
     abrirLivro("historia");//chama a função abrir(ao clicar no botão)
});

document.getElementById("btn-capitulos").addEventListener("click", (evento) => {
    evento.preventDefault();
    abrirLivro("capitulos");//vai para o ecrã capítulos
});

document.getElementById("btn-fechar").addEventListener("click", fecharLivro);
document.getElementById("btn-anterior").addEventListener("click", paginaAnterior);
document.getElementById("btn-proxima").addEventListener("click", paginaSeguinte);
document.getElementById("btn-menu").addEventListener("click", () => mostrarTela("tela-menu"));
document.getElementById("btn-reler").addEventListener("click", () => abrirHistoria(historiaAtual));
document.getElementById("btn-fim-menu").addEventListener("click", () => mostrarTela("tela-menu"));


criarCartoes();

