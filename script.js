const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: " Você acredita que reduzir o uso de combustíveis fósseis pode ajudar a combater o aquecimento global?",
        alternativas: [
            "Sim, é fundamental para reduzir as emissões de carbono.",
            "Não,não faz diferença significativa."
        ]
    },
    {
        enunciado: "O reflorestamento é uma solução eficaz para combater o aquecimento global?",
        alternativas: [
            "Sim, as árvores ajudam a absorver CO2 da atmosfera.",
            "Não, plantar árvores não resolve o problema das emissões industriais."
        ]
    },
     {
        enunciado: "Você acha que o uso de energias renováveis pode substituir os combustíveis fósseis?",
        alternativas: [
            "Sim, energias como solar e eólica são uma alternativa viável.",
            "Não, elas não são suficientes para suprir a demanda mundial de energia."
        ]
    },
    {
        enunciado: "O aumento das temperaturas globais já está afetando o ecossistemas e a biodiversidade?",
        alternativas: [
            "Sim, muitas espécies estão sendo ameaçadas pelo clima extremo.",
            "Não, os ecossistemas estão se adaptando naturalmente."
        ]
    },
    {
        enunciado: "Você acha que ações governamentais, como regularmentação e politicas ambientais, são importantes para combater o aquecimento global?",
        alternativas: [
            "Sim, políticas globais são essenciais para enfrentar a crise climática.",
            "Não, a iniciativa individual é mais importante do que leis e regulamentações."
        ]
    }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.lenght){
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for (const alternativa of perguntaAtual.alternativas){
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
} 
mostraPergunta();

function respostaSelecionada(opcaoSelecionada){
    const afirmacoes = opcaoSelecionada.afirmacoes;
    historiaFinal = afirmacoes;
    historiaFinal  += afirmacoes + "";
    atual++;
    mostraPergunta();
}

function mostraResultado(){
    caixaPergunta.textContent = ""
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "" ;
}