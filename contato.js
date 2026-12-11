/* CONTATO: formulário com validação.
   Sem servidor, a mensagem fica salva só neste navegador  */

$("#formContato").innerHTML = campo("nome", "Nome completo") + campo("email", "E-mail", "email") +
  selecao("assunto", "Assunto", ["Dúvida", "Troca", "Elogio", "Reclamação"]) +
  campo("mensagem", "Mensagem", "textarea") + '<button class="botao verde">Enviar</button>';

validarFormulario($("#formContato"), (dados) => {
  salvar("nota10_mensagens", [...ler("nota10_mensagens"), dados]);
  recado("Mensagem registrada. Obrigado!");
});
