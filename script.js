// -------------------------------------------------------------
// Frases
// -------------------------------------------------------------

const frases = [
    "A tecnologia precisa de mulheres incríveis como você!",
    "Não tenha medo de ser uma líder na TI.",
    "Você é capaz de transformar o mundo com a sua programação!",
    "Cada linha de código que você escreve é um passo para o futuro.",
    "Meninas na tecnologia estão mudando o jogo. Seja uma delas!",
    "A inovação começa com a sua ideia. Acredite na sua visão.",
    "Na TI, a criatividade não tem limites. Você é a prova disso!",
    "Nunca subestime o poder de uma mulher com um computador.",
    "As mulheres estão dominando a tecnologia. Seja uma pioneira!",
    "Seu talento em TI pode mudar o mundo. Vá em frente!"
];

// Função gerar frase aleatória
function gerarFrase() {
    const randomIndex = Math.floor(Math.random() * frases.length);
    const frase = frases[randomIndex];
    document.getElementById('fraseArea').textContent = `"${frase}"`;
}

document.getElementById('gerarFraseBtn').addEventListener('click', gerarFrase);