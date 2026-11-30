const livro = document.getElementById("livro");

function abrirLivro(destino){
      livro.classList.add("aberto");
      console.log("Livro aberto. Destino:", destino)
      //colocar história nº 1
}

function fecharLivro(){
    livro.classList.remove("aberto");
} 

document.getElementById("btn-abrir").addEventListener("click", (evento) => {
     evento.preventDefault();
     abrirLivro("historia");
});

document.getElementById("btn-capitulos").addEventListener("click", (evento) => {
    evento.preventDefault();
    abrirLivro("capitulos");
});

document.getElementById("btn-fechar").addEventListener("click", (evento) => {
    evento.preventDefault();
    fecharLivro();
});