// Número fictício da barbearia
const telefone = "5521999999999";

// Botão da página inicial
const btnAgendamento = document.getElementById("btnAgendamento");

// Botão da seção de contato
const btnWhatsApp = document.getElementById("btnWhatsApp");

// Função para abrir o WhatsApp
function abrirWhatsApp() {

    const mensagem = "Olá! Gostaria de agendar um horário na barbearia.";

    const mensagemCodificada = encodeURIComponent(mensagem);

    const link = `https://wa.me/${telefone}?text=${mensagemCodificada}`;

    window.open(link, "_blank");

}

// Eventos dos botões
btnAgendamento.addEventListener("click", abrirWhatsApp);

btnWhatsApp.addEventListener("click", abrirWhatsApp);

function selecionarServico(servico) {

    const mensagem = `Olá! Gostaria de agendar o serviço: ${servico}.`;

    const mensagemCodificada = encodeURIComponent(mensagem);

    const link = `https://wa.me/${telefone}?text=${mensagemCodificada}`;

    window.open(link, "_blank");

}

const menuToggle = document.getElementById("menuToggle");

const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function() {

    menu.classList.toggle("ativo");

});