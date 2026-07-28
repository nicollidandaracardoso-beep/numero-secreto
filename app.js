let numeroMinimo = 1;
let numeroMaximo = 10;
let numeroSecreto;

let tentativas = 0;
let pontos = 100;
let pontosBase = 100;
let sequencia = 0;
let jogoFinalizado = false;

let historico = [];

const chute = document.getElementById("chute");
const btnChutar = document.getElementById("btnChutar");
const btnNovoJogo = document.getElementById("btnNovoJogo");
const btnLimpar = document.getElementById("btnLimpar");

const mensagem = document.getElementById("mensagem");
const dica = document.getElementById("dica");

const tentativasElemento = document.getElementById("tentativas");
const pontosElemento = document.getElementById("pontos");
const sequenciaElemento = document.getElementById("sequencia");
const recordeElemento = document.getElementById("recorde");

const listaHistorico = document.getElementById("listaHistorico");
const totalHistorico = document.getElementById("totalHistorico");

const modal = document.getElementById("modal");
const numeroModal = document.getElementById("numeroModal");
const pontosModal = document.getElementById("pontosModal");
const mensagemModal = document.getElementById("mensagemModal");
const btnModalNovo = document.getElementById("btnModalNovo");

const niveis = document.querySelectorAll(".nivel");
const personagem = document.getElementById("personagem");

const CHAVE_HISTORICO = "historicoNumeroSecreto";
const CHAVE_SEQUENCIA = "sequenciaNumeroSecreto";
const CHAVE_RECORDE = "recordeNumeroSecreto";

function gerarNumero() {
    return Math.floor(Math.random() * (numeroMaximo - numeroMinimo + 1)) + numeroMinimo;
}

function calcularProximidade(numero) {
    const distancia = Math.abs(numero - numeroSecreto);
    const intervalo = numeroMaximo - numeroMinimo;
    const percentual = distancia / intervalo;

    if (percentual <= 0.05) return "quente";
    if (percentual <= 0.15) return "morno";
    return "frio";
}

function iniciarJogo() {
    numeroSecreto = gerarNumero();
    tentativas = 0;
    pontos = pontosBase;
    jogoFinalizado = false;

    mensagem.textContent = `Escolha um número entre ${numeroMinimo} e ${numeroMaximo}.`;
    dica.textContent = "Digite seu palpite abaixo.";

    chute.value = "";
    chute.disabled = false;
    btnChutar.disabled = false;

    atualizarInterface();
    chute.focus();
}

function verificarChute() {
    if (jogoFinalizado) return;

    const valor = chute.value.trim();

    if (valor === "") {
        dica.textContent = "Digite um número primeiro.";
        chute.focus();
        return;
    }

    const numero = Number(valor);

    if (!Number.isInteger(numero) || numero < numeroMinimo || numero > numeroMaximo) {
        dica.textContent = `Digite um número entre ${numeroMinimo} e ${numeroMaximo}.`;
        chute.focus();
        return;
    }

    tentativas++;

    if (numero === numeroSecreto) {
        acertou();
        return;
    }

    const proximidade = calcularProximidade(numero);
    const penalidade = proximidade === "quente" ? 5 : proximidade === "morno" ? 10 : 15;

    pontos = Math.max(0, pontos - penalidade);

    const direcao = numero > numeroSecreto ? "menor" : "maior";
    const textoProximidade = {
        quente: "Muito perto!",
        morno: "Está esquentando.",
        frio: "Ainda está longe."
    }[proximidade];

    dica.textContent = `O número secreto é ${direcao}. ${textoProximidade}`;

    chute.value = "";
    chute.focus();
    atualizarInterface();
}

function acertou() {
    jogoFinalizado = true;
    sequencia++;

    adicionarHistorico();
    atualizarRecorde();
    salvarDados();
    atualizarInterface();

    mensagem.textContent = "Você acertou!";
    dica.textContent = `O número era ${numeroSecreto}.`;

    chute.disabled = true;
    btnChutar.disabled = true;

    numeroModal.textContent = numeroSecreto;
    pontosModal.textContent = pontos;
    mensagemModal.textContent = `Você acertou em ${tentativas} tentativa${tentativas === 1 ? "" : "s"}.`;

    modal.classList.add("aberto");

    personagem.classList.add("comemorar");
    personagem.addEventListener("animationend", () => {
        personagem.classList.remove("comemorar");
    }, { once: true });
}

function adicionarHistorico() {
    historico.unshift({
        numero: numeroSecreto,
        tentativas: tentativas,
        pontos: pontos
    });

    if (historico.length > 10) {
        historico.pop();
    }
}

function atualizarInterface() {
    tentativasElemento.textContent = tentativas;
    pontosElemento.textContent = pontos;
    sequenciaElemento.textContent = sequencia;

    const recorde = Number(localStorage.getItem(CHAVE_RECORDE)) || 0;
    recordeElemento.textContent = recorde;

    atualizarHistorico();
}

function atualizarRecorde() {
    const recordeAtual = Number(localStorage.getItem(CHAVE_RECORDE)) || 0;

    if (pontos > recordeAtual) {
        localStorage.setItem(CHAVE_RECORDE, pontos);
    }
}

function atualizarHistorico() {
    listaHistorico.innerHTML = "";

    if (historico.length === 0) {
        const vazio = document.createElement("span");
        vazio.className = "vazio";
        vazio.textContent = "Nenhum acerto ainda.";
        listaHistorico.appendChild(vazio);
    } else {
        historico.forEach(item => {
            const numero = document.createElement("span");
            numero.className = "numero-historico";
            numero.textContent = item.numero;
            numero.title = `${item.tentativas} tentativa(s) · ${item.pontos} pontos`;
            listaHistorico.appendChild(numero);
        });
    }

    totalHistorico.textContent = historico.length === 1 ? "1 jogo" : `${historico.length} jogos`;
}

function salvarDados() {
    localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(historico));
    localStorage.setItem(CHAVE_SEQUENCIA, sequencia);
}

function carregarDados() {
    const dados = localStorage.getItem(CHAVE_HISTORICO);

    if (dados) {
        try {
            historico = JSON.parse(dados);
        } catch {
            historico = [];
        }
    }

    const sequenciaSalva = Number(localStorage.getItem(CHAVE_SEQUENCIA));
    if (!isNaN(sequenciaSalva)) {
        sequencia = sequenciaSalva;
    }
}

function fecharModal() {
    modal.classList.remove("aberto");
}

function trocarNivel(nivel) {
    niveis.forEach(item => item.classList.remove("ativo"));
    nivel.classList.add("ativo");

    numeroMinimo = Number(nivel.dataset.min);
    numeroMaximo = Number(nivel.dataset.max);
    pontosBase = Number(nivel.dataset.pontos);

    chute.min = numeroMinimo;
    chute.max = numeroMaximo;

    iniciarJogo();
}

niveis.forEach(nivel => {
    nivel.addEventListener("click", () => trocarNivel(nivel));
});

btnChutar.addEventListener("click", verificarChute);

btnNovoJogo.addEventListener("click", () => {
    fecharModal();
    iniciarJogo();
});

btnModalNovo.addEventListener("click", () => {
    fecharModal();
    iniciarJogo();
});

btnLimpar.addEventListener("click", () => {
    if (historico.length === 0) {
        dica.textContent = "O histórico já está vazio.";
        return;
    }

    const confirmar = confirm("Deseja realmente apagar o histórico e a sequência de vitórias?");
    if (!confirmar) return;

    historico = [];
    sequencia = 0;
    salvarDados();
    atualizarInterface();

    dica.textContent = "Histórico apagado.";
});

chute.addEventListener("keydown", evento => {
    if (evento.key === "Enter") {
        verificarChute();
    }
});

modal.addEventListener("click", evento => {
    if (evento.target === modal) {
        fecharModal();
    }
});

carregarDados();
iniciarJogo();
