/* =========================================================
   VALIDAÇÕES. Cada regra devolve "" (certo) ou a mensagem de erro.
   O nome da regra é igual ao atributo name do campo no HTML.
   ========================================================= */

const soNumeros = (v) => v.replace(/\D/g, "");

// CPF: confere os dois dígitos verificadores (cálculo oficial)
function cpfValido(valor) {
  const cpf = soNumeros(valor);
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;   // 111.111.111-11 não vale
  for (const tamanho of [9, 10]) {
    let soma = 0;
    for (let i = 0; i < tamanho; i++) soma += Number(cpf[i]) * (tamanho + 1 - i);
    const digito = ((soma * 10) % 11) % 10;
    if (digito !== Number(cpf[tamanho])) return false;
  }
  return true;
}

const REGRAS = {
  nome: (v) => (v.length >= 5 && v.includes(" ") ? "" : "Digite nome e sobrenome."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "E-mail inválido. Exemplo: ana@email.com"),
  cpf: (v) => (cpfValido(v) ? "" : "CPF inválido."),
  telefone: (v) => (/^\d{10,11}$/.test(soNumeros(v)) ? "" : "Digite o DDD e o número."),
  nascimento: (v) => (v && v <= new Date().toISOString().slice(0, 10) && v >= "1900-01-01" ? "" : "Data inválida."),
  cidade: (v) => (v.length >= 2 ? "" : "Informe a cidade."),
  cep: (v) => (/^\d{5}-?\d{3}$/.test(v) ? "" : "CEP deve ter 8 números."),
  endereco: (v) => (v.length >= 8 ? "" : "Informe rua, número e bairro."),
  pagamento: (v) => (v ? "" : "Escolha a forma de pagamento."),
  assunto: (v) => (v ? "" : "Escolha um assunto."),
  mensagem: (v) => (v.length >= 10 ? "" : "Escreva pelo menos 10 letras."),
};

// Liga a validação num formulário. aoAcertar recebe os dados já conferidos.
function validarFormulario(form, aoAcertar) {
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();                       // não recarrega a página
    const dados = {};
    let primeiroErrado = null;

    form.querySelectorAll("input, select, textarea").forEach((campo) => {
      const valor = campo.value.trim();
      const erro = REGRAS[campo.name](valor);
      dados[campo.name] = valor;
      form.querySelector(`[data-erro="${campo.name}"]`).textContent = erro;
      campo.setAttribute("aria-invalid", erro ? "true" : "false");
      if (erro && !primeiroErrado) primeiroErrado = campo;
    });

    if (primeiroErrado) primeiroErrado.focus();    // leva o usuário até o erro
    else if (aoAcertar(dados) !== false) form.reset();
  });
}

// Cria o HTML de um campo (rótulo + entrada + lugar do erro)
function campo(name, rotulo, tipo = "text", extra = "") {
  const entrada = tipo === "textarea"
    ? `<textarea id="${name}" name="${name}" rows="4"></textarea>`
    : `<input id="${name}" name="${name}" type="${tipo}" ${extra}>`;
  return `<div><label for="${name}">${rotulo}</label>${entrada}<span class="erro" data-erro="${name}"></span></div>`;
}
function selecao(name, rotulo, opcoes) {
  return `<div><label for="${name}">${rotulo}</label><select id="${name}" name="${name}">
    <option value="">Escolha...</option>${opcoes.map((o) => `<option>${o}</option>`).join("")}
  </select><span class="erro" data-erro="${name}"></span></div>`;
}
