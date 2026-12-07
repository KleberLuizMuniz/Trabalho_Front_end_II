class EstoqueArCondicionado {
    #codigoProduto;
    #nomeProduto;
    #marca;
    #modelo;
    #quantidadeEstoque;

    constructor(codigoProduto, nomeProduto, marca, modelo, quantidadeEstoque) {
        this.#codigoProduto = codigoProduto;
        this.#nomeProduto = nomeProduto;
        this.#marca = marca;
        this.#modelo = modelo;
        this.#quantidadeEstoque = Number(quantidadeEstoque);
    }

    get codigoProduto() {
        return this.#codigoProduto;
    }

    get nomeProduto() {
        return this.#nomeProduto;
    }

    get marca() {
        return this.#marca;
    }

    get modelo() {
        return this.#modelo;
    }

    get quantidadeEstoque() {
        return this.#quantidadeEstoque;
    }

    adicionarUnidades(quantidade) {
        this.#quantidadeEstoque = this.#quantidadeEstoque + quantidade;
    }

    retirarUnidades(quantidade) {
        let novoEstoque = this.#quantidadeEstoque - quantidade;
        if (novoEstoque < 0) {
            return false;
        }
        this.#quantidadeEstoque = novoEstoque;
        return true;
    }
}
