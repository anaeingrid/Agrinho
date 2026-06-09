const quiz = document.getElementById("quiz");
const resultado = document.getElementById("resultado");

quiz.addEventListener("submit", function(event) {

    event.preventDefault();

    let total = 0;

    for(let i = 1; i <= 10; i++) {

        const resposta = document.querySelector(
            `input[name="q${i}"]:checked`
        );

        if(!resposta){
            alert(`Responda a pergunta ${i}.`);
            return;
        }

        total += Number(resposta.value);
    }

    let mensagem = "";
    let classe = "";

    if(total <= 140){
        mensagem = "🌱 Excelente! Sua pegada ecológica é baixa.";
        classe = "verde";
    }
    else if(total <= 220){
        mensagem = "♻️ Boa! Você pode melhorar alguns hábitos.";
        classe = "amarelo";
    }
    else{
        mensagem = "⚠️ Atenção! Sua pegada ecológica é alta.";
        classe = "vermelho";
    }

    resultado.className = classe;

    resultado.innerHTML = `
        <h2>Resultado</h2>
        <p><strong>Pontuação:</strong> ${total}</p>
        <p>${mensagem}</p>
    `;

    resultado.scrollIntoView({
        behavior: "smooth"
    });
});