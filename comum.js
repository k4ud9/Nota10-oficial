/* =========================================================
   CÓDIGO USADO POR TODAS AS PÁGINAS:
   cabeçalho, rodapé, carrinho e funções de apoio
   ========================================================= */

// Atalho para pegar um elemento da página
const $ = (seletor) => document.querySelector(seletor);

// Segurança: transforma < > & " em texto, para ninguém injetar código pelo formulário
const seguro = (texto) =>
  String(texto).replace(/[&<>"]/g, (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[s]));

const dinheiro = (valor) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// localStorage guarda dados no navegador, mesmo depois de fechar a página
function ler(chave) {
  try { return JSON.parse(localStorage.getItem(chave)) || []; } catch { return []; }
}
function salvar(chave, valor) {
  try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* navegador bloqueou */ }
}

/* Classe Carrinho: cada item é { produtoId, tamanho, personalizacao, quantidade } */
class Carrinho {
  constructor() {
    // descarta itens de produtos que não existem mais
    this.itens = ler("nota10_carrinho").filter((i) => PRODUTOS.some((p) => p.id === i.produtoId));
  }
  produto(item) { return PRODUTOS.find((p) => p.id === item.produtoId); }
  quantidadeDe(id) { return this.itens.filter((i) => i.produtoId === id).reduce((s, i) => s + i.quantidade, 0); }
  adicionar(produtoId, tamanho, personalizacao, quantidade) {
    const produto = PRODUTOS.find((p) => p.id === produtoId);
    if (this.quantidadeDe(produtoId) + quantidade > produto.estoque) return false;  // validação de estoque
    const igual = this.itens.find((i) => i.produtoId === produtoId && i.tamanho === tamanho && i.personalizacao === personalizacao);
    if (igual) igual.quantidade += quantidade;
    else this.itens.push({ produtoId, tamanho, personalizacao, quantidade });
    this.guardar();
    return true;
  }
  alterar(posicao, quantidade) {
    const item = this.itens[posicao];
    const maximo = this.produto(item).estoque - this.quantidadeDe(item.produtoId) + item.quantidade;
    item.quantidade = Math.max(1, Math.min(maximo, Math.trunc(quantidade) || 1));
    this.guardar();
  }
  remover(posicao) { this.itens.splice(posicao, 1); this.guardar(); }
  limpar() { this.itens = []; this.guardar(); }
  total() { return this.itens.reduce((s, i) => s + this.produto(i).preco * i.quantidade, 0); }
  contar() { return this.itens.reduce((s, i) => s + i.quantidade, 0); }
  guardar() { salvar("nota10_carrinho", this.itens); atualizarContador(); }
}

const carrinho = new Carrinho();

function atualizarContador() {
  const contador = $("#contador");
  if (contador) contador.textContent = carrinho.contar();
}

// Mensagem rápida no pé da tela. aria-live faz o leitor de tela anunciar.
let tempoRecado;
function recado(mensagem) {
  const caixa = $("#recado");
  caixa.textContent = mensagem;
  caixa.hidden = false;
  clearTimeout(tempoRecado);
  tempoRecado = setTimeout(() => (caixa.hidden = true), 3500);
}

// Monta o cabeçalho e o rodapé uma vez só, para não repetir HTML em cada página
function montarPagina() {
  const atual = document.body.dataset.pagina;
  const link = (arquivo, nome, id) => `<a href="${arquivo}" ${atual === id ? 'aria-current="page"' : ""}>${nome}</a>`;
  $("#topo").innerHTML = `<a class="pular" href="#conteudo">Pular para o conteúdo</a>
    <div class="container">
      <a class="logo" href="index.html">⚽ Nota <b>10</b></a>
      <nav aria-label="Menu principal">
        ${link("index.html", "Catálogo", "catalogo")}
        ${link("cadastro.html", "Cadastro", "cadastro")}
        ${link("contato.html", "Contato", "contato")}
        ${link("carrinho.html", '🛒 Carrinho (<span id="contador">0</span>)', "carrinho")}
      </nav>
    </div>`;
  $("#rodape").innerHTML = `<div class="container">© ${new Date().getFullYear()} Nota 10 · Artigos de futebol · <a href="contato.html">Fale conosco</a><br><small>Loja fictícia, projeto escolar.</small></div>`;
  document.body.insertAdjacentHTML("beforeend", '<div id="recado" role="status" aria-live="polite" hidden></div>');
  atualizarContador();
}
montarPagina();
