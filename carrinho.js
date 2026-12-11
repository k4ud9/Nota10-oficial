/* CARRINHO: mostra os itens, calcula o total e finaliza o pedido */

const FRETE_GRATIS = 300;   // valor para ganhar frete grátis
const FRETE = 19.9;

function mostrarCarrinho() {
  const total = carrinho.total();
  const vazio = carrinho.itens.length === 0;
  $("#finalizar").hidden = vazio;

  if (vazio) {
    $("#itens").innerHTML = '<p>Seu carrinho está no banco de reservas. <a href="index.html">Escolher produtos</a></p>';
    return;
  }

  const porcento = Math.min(100, (total / FRETE_GRATIS) * 100);
  const frete = total >= FRETE_GRATIS ? 0 : FRETE;

  $("#itens").innerHTML = carrinho.itens.map((item, i) => {
    const p = carrinho.produto(item);
    return `<div class="item">
      <div><strong>${p.nome}</strong><br><span class="etiqueta">Tamanho ${seguro(item.tamanho)}
        ${item.personalizacao ? " · " + seguro(item.personalizacao) : ""} · ${dinheiro(p.preco)}</span></div>
      <input type="number" min="1" value="${item.quantidade}" data-qtd="${i}" aria-label="Quantidade de ${p.nome}">
      <button class="botao simples" data-remover="${i}">Remover</button>
    </div>`;
  }).join("") + `
    <p>${frete ? `Faltam ${dinheiro(FRETE_GRATIS - total)} para o gol do frete grátis 🥅` : "⚽ GOL! Frete grátis!"}</p>
    <div class="campo-frete" aria-hidden="true"><div style="width:${porcento}%"></div><span style="left:${porcento}%">⚽</span></div>
    <p>Produtos: ${dinheiro(total)} · Frete: ${dinheiro(frete)}<br><span class="preco">Total: ${dinheiro(total + frete)}</span></p>`;
}

// Um único "ouvinte" cuida de todos os botões e campos da lista
$("#itens").addEventListener("click", (e) => {
  if (e.target.dataset.remover !== undefined) { carrinho.remover(Number(e.target.dataset.remover)); mostrarCarrinho(); }
});
$("#itens").addEventListener("change", (e) => {
  if (e.target.dataset.qtd !== undefined) { carrinho.alterar(Number(e.target.dataset.qtd), Number(e.target.value)); mostrarCarrinho(); }
});

$("#pedido").innerHTML = campo("nome", "Nome completo") + campo("email", "E-mail", "email") +
  campo("cep", "CEP", "text", 'inputmode="numeric" maxlength="9"') + campo("endereco", "Endereço") +
  selecao("pagamento", "Pagamento", ["Pix", "Boleto", "Cartão na entrega"]) +
  '<button class="botao verde">Finalizar pedido</button>';

validarFormulario($("#pedido"), (dados) => {
  const numero = Date.now().toString().slice(-6);
  carrinho.limpar();
  mostrarCarrinho();
  $("#confirmacao").innerHTML = `<p class="aviso">🏆 Pedido nº ${numero} registrado. Obrigado, ${seguro(dados.nome)}!</p>`;
});

mostrarCarrinho();
