/* LISTAGEM com busca, filtro por categoria e marca, e ordenação */

$("#categoria").innerHTML += CATEGORIAS.map((c) => `<option value="${c.id}">${c.nome}</option>`).join("");
$("#marca").innerHTML += [...new Set(PRODUTOS.map((p) => p.marca))].map((m) => `<option>${m}</option>`).join("");

// Ignora acentos e maiúsculas: "meiao" encontra "Meião"
const simplificar = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function mostrarProdutos() {
  const busca = simplificar($("#busca").value);
  const categoria = $("#categoria").value;
  const marca = $("#marca").value;
  const ordem = $("#ordem").value;

  const lista = PRODUTOS.filter((p) =>
    simplificar(p.nome).includes(busca) &&
    (!categoria || p.categoria.id === categoria) &&
    (!marca || p.marca === marca)
  );
  if (ordem === "menor") lista.sort((a, b) => a.preco - b.preco);
  if (ordem === "maior") lista.sort((a, b) => b.preco - a.preco);
  if (ordem === "nome") lista.sort((a, b) => a.nome.localeCompare(b.nome));

  $("#total").textContent = `${lista.length} produto(s) em campo`;
  $("#lista").innerHTML = lista.map((p) => `
    <article class="cartao">
      <div class="foto">${desenho(p)}</div>
      <span class="etiqueta">${p.categoria.nome} · ${p.marca}</span>
      <h3>${p.nome}</h3>
      <span class="preco">${dinheiro(p.preco)}</span>
      <a class="botao verde" href="produto.html#${p.id}">Ver detalhes</a>
    </article>`).join("") || "<p>Nenhum produto encontrado. Tente outro filtro.</p>";
}

["busca", "categoria", "marca", "ordem"].forEach((id) => $("#" + id).addEventListener("input", mostrarProdutos));
mostrarProdutos();
