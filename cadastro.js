/* TELAS DA CLASSE CLIENTE: cadastro, listagem, filtro e exclusão */

$("#formCliente").innerHTML = campo("nome", "Nome completo") + campo("email", "E-mail", "email") +
  campo("cpf", "CPF", "text", 'inputmode="numeric" maxlength="14"') +
  campo("telefone", "Telefone com DDD", "tel") + campo("nascimento", "Data de nascimento", "date") +
  campo("cidade", "Cidade") + '<button class="botao verde">Cadastrar</button>';

let clientes = ler("nota10_clientes");

function mostrarClientes() {
  const busca = $("#buscaCliente").value.toLowerCase();
  const lista = clientes.filter((c) => (c.nome + " " + c.cidade).toLowerCase().includes(busca));
  $("#listaClientes").innerHTML = lista.map((c) => `
    <div class="item">
      <div><strong>${seguro(c.nome)}</strong><br><span class="etiqueta">${seguro(c.email)} · ${seguro(c.telefone)}<br>
        CPF ***.***.***-${soNumeros(c.cpf).slice(-2)} · Nasc. ${seguro(c.nascimento.split("-").reverse().join("/"))} · ${seguro(c.cidade)}</span></div>
      <button class="botao simples" data-cpf="${soNumeros(c.cpf)}">Excluir</button>
    </div>`).join("") || "<p>Nenhum cliente na lista ainda.</p>";
}

validarFormulario($("#formCliente"), (dados) => {
  if (clientes.some((c) => soNumeros(c.cpf) === soNumeros(dados.cpf))) {
    recado("Este CPF já está cadastrado.");
    return false;                                  // false = não apaga o formulário
  }
  clientes.push(new Cliente(dados));
  salvar("nota10_clientes", clientes);
  mostrarClientes();
  recado("Cadastro feito. Você está escalado!");
});

$("#listaClientes").addEventListener("click", (e) => {
  if (!e.target.dataset.cpf) return;
  clientes = clientes.filter((c) => soNumeros(c.cpf) !== e.target.dataset.cpf);
  salvar("nota10_clientes", clientes);
  mostrarClientes();
});
$("#buscaCliente").addEventListener("input", mostrarClientes);
mostrarClientes();
