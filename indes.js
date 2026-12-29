let valores = [];

function adicionar() {
    console.log("teste")
    let nome = document.getElementById('nome').value
    let valor = document.getElementById('valor').value
    let obj = {nome: nome, valor: valor}
    valores.push(obj)
    console.log(valores)
};

function gerarGrafico() {
    valores.forEach
}