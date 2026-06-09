const quiz = document.getElementById("quiz");
const resultado = document.getElementById("resultado");

quiz.addEventListener("submit", function(event) {
    event.preventDefault();

    const q1 = Number(document.querySelector('input[name="q1"]:checked').value);
    const q2 = Number(document.querySelector('input[name="q2"]:checked').value);
    const q3 = Number(document.querySelector('input[name="q3"]:checked').value);
    const q4 = Number(document.querySelector('input[name="q4"]:checked').value);

    const total = q1 + q2 + q3 + q4;

    let classificacao = "";
    let dica = "";
    let classe = "";

    if (total <= 50) {
        classificacao = "🌎 Pegada Ecológica Baixa";
        classe = "baixa";
        dica =
            "Parabéns! Seus hábitos causam pouco impacto ambiental. Continue utilizando meios de transporte sustentáveis, reduzindo desperdícios e incentivando outras pessoas.";
    }
    else if (total <= 90) {
        classificacao = "🌱 Pegada Ecológica Média";
        classe = "media";
        dica =
            "Você já possui algumas práticas sustentáveis, mas pode melhorar reduzindo o consumo de produtos industrializados, evitando desperdícios e reciclando mais.";
    }
    else {
        classificacao = "⚠️ Pegada Ecológica Alta";
        classe = "alta";
        dica =
            "Seu estilo de vida gera um impacto maior no meio ambiente. Tente usar mais transporte coletivo, diminuir o desperdício de alimentos, reciclar e consumir menos produtos com embalagens plásticas.";
    }

    resultado.style.display = "block";
    resultado.className = classe;

    resultado.innerHTML = `
        <h2>${classificacao}</h2>
        <p><strong>Pontuação:</strong> ${total} pontos</p>
        <br>
        <p>${dica}</p>
    `;
});