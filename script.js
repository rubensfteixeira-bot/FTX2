document.getElementById('tmb-form').addEventListener('submit', function(e) {
    e.preventDefault();
    calcularTMB();
});

document.getElementById('gerar-dieta').addEventListener('click', gerarDieta);

function calcularTMB() {
    const idade = parseInt(document.getElementById('idade').value);
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseInt(document.getElementById('altura').value);
    const sexo = document.getElementById('sexo').value;

    let tmb;
    if (sexo === 'masculino') {
        tmb = 88.362 + (13.397 * peso) + (4.799 * altura) - (5.677 * idade);
    } else {
        tmb = 447.593 + (9.247 * peso) + (3.098 * altura) - (4.330 * idade);
    }

    tmb = Math.round(tmb);

    document.getElementById('tmb-valor').textContent = `Sua TMB é aproximadamente ${tmb} calorias por dia.`;
    document.getElementById('resultado-tmb').style.display = 'block';
}

function gerarDieta() {
    const objetivo = document.getElementById('objetivo').value;
    const tmb = parseInt(document.getElementById('tmb-valor').textContent.match(/\d+/)[0]);

    let mensagem;
    if (objetivo === 'emagrecimento') {
        mensagem = `Para emagrecer, considere uma dieta com cerca de ${tmb - 500} calorias por dia.`;
    } else {
        mensagem = `Para ganhar massa, considere uma dieta com cerca de ${tmb + 300} calorias por dia.`;
    }

    mensagem += "\n\nLembre-se de consultar um nutricionista para uma dieta personalizada e segura.";

    document.getElementById('dieta-texto').textContent = mensagem;
    document.getElementById('dieta-resultado').style.display = 'block';
}
