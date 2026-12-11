/* DETALHE DO PRODUTO. O número depois do # no endereço diz qual é o produto. */

function mostrarDetalhe() {
  const id = Number(location.hash.slice(1)) || 1;
  const p = PRODUTOS.find((item) => item.id === id);
  if (!p) { $("#detalhe").innerHTML = '<p>Produto não encontrado. <a href="index.html">Voltar</a></p>'; return; }
  const camisa = p.categoria.id === "camisas";
  document.title = `${p.nome} | Nota 10`;

  $("#detalhe").innerHTML = `
    <div class="foto" id="imagem">${desenho(p)}</div>
    <form class="painel formulario" id="compra" novalidate>
      <span class="etiqueta">${p.categoria.nome} · Marca ${p.marca} · Código ${p.id}</span>
      <h1>${p.nome}</h1>
      <span class="preco">${dinheiro(p.preco)}</span>
      <p>${p.descricao}</p>
      <span>Em estoque: ${p.estoque}</span>
      <div><label for="tamanho">Tamanho</label>
        <select id="tamanho"><option value="">Escolha...</option>${p.tamanhos.map((t) => `<option>${t}</option>`).join("")}</select></div>
      ${camisa ? `
      <fieldset><legend>⭐ Monte seu manto (opcional)</legend>
        <label for="nomeCamisa">Nome</label><input id="nomeCamisa" maxlength="10">
        <label for="numeroCamisa">Número</label><input id="numeroCamisa" inputmode="numeric" maxlength="2">
      </fieldset>` : ""}
      <div><label for="qtd">Quantidade</label><input id="qtd" type="number" min="1" max="${p.estoque}" value="1"></div>
      <span class="erro" id="erroCompra" role="alert"></span>
      <button class="botao verde">Adicionar ao carrinho</button>
    </form>`;

  if (camisa) {
    // FUNCIONALIDADE CRIATIVA: a camisa muda enquanto a pessoa digita
    $("#compra").addEventListener("input", () => {
      $("#numeroCamisa").value = $("#numeroCamisa").value.replace(/\D/g, "");
      $("#imagem").innerHTML = desenho(p, $("#nomeCamisa").value.toUpperCase() || "NOTA", $("#numeroCamisa").value || "10");
    });
  }

  $("#compra").addEventListener("submit", (evento) => {
    evento.preventDefault();
    const tamanho = $("#tamanho").value;
    const qtd = Number($("#qtd").value);
    const erro = $("#erroCompra");
    if (!tamanho) { erro.textContent = "Escolha um tamanho."; return; }
    if (!Number.isInteger(qtd) || qtd < 1) { erro.textContent = "Quantidade inválida."; return; }
    const texto = camisa ? `${$("#nomeCamisa").value.toUpperCase()} ${$("#numeroCamisa").value}`.trim() : "";
    if (!carrinho.adicionar(p.id, tamanho, texto, qtd)) { erro.textContent = "Não há estoque suficiente."; return; }
    erro.textContent = "";
    recado("⚽ Gol! Produto adicionado ao carrinho.");
  });
}

window.addEventListener("hashchange", mostrarDetalhe);
mostrarDetalhe();
