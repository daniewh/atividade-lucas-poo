class Produto {
    constructor(){
        this.nomeDisplay = document.querySelector('#card-nome');
        this.preview = document.querySelector('#card-preview');
        this.estaAtvo = true
}
atualizarTexto(novoTexto){
    this.nomeDisplay.textContent = novoTexto;
}
atualizarCor(mudarCor){
    this.preview.style.backgroundColor = mudarCor;
}
toggleAtivo(){
    this.estaAtivo = !this.estaAtivo;
    console.log("Produto ativo:", this.estaAtivo);
}
alternarStatus(){
    this.estaAtivo = !this.estaAtivo;
    if(this.estaAtivo){
        this.preview.style.border = "4px solid green";
    } else {
        this.preview.style.border = "4px dashed red";
    }
}
}

Produto = new Produto(); /* objeto */
/* select - > evento -> ação */
/* selecão é document.querySelect */
/* evento é addEventListener ('input', (event) => { *////

document.querySelector('#in-nome').addEventListener('input', (event) =>{
    Produto.atualizarTexto(event.target.value);
});
document.querySelector('#in-color').addEventListener('input', (event) => {
    Produto.atualizarCor(event.target.value);
});
document.querySelector('#card-preview').addEventListener('contextmenu', (event) => {
    event.preventDefault();
    Produto.alternarStatus();
});
