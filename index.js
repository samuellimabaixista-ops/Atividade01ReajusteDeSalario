import express from 'express';

const host = '0.0.0.0';
const porta = 3200;

const server = express();

server.get('/', (requisicao, resposta) => {
    const { idade, sexo, salario_base, anoContratacao, matricula } = requisicao.query;

    // Validação dos dados
    if (!idade || !sexo || !salario_base || !anoContratacao || !matricula) {
        return resposta.send(`
            <h1>Erro: Dados incompletos</h1>
            <p>Por favor, informe todos os parâmetros na URL.</p>
            <p>Exemplo: <code>http://localhost:3200/?idade=18&sexo=F&salario_base=1700&anoContratacao=2014&matricula=12345</code></p>
        `);
    }

    const idadeNum = parseInt(idade);
    const salarioBase = parseFloat(salario_base);
    const anoContratacaoNum = parseInt(anoContratacao);
    const matriculaNum = parseInt(matricula);

    if (idadeNum <= 16) {
        return resposta.send('<h1>Erro: Idade deve ser maior que 16 anos.</h1>');
    }
    if (salarioBase <= 0) {
        return resposta.send('<h1>Erro: Salário base deve ser um número real válido e maior que zero.</h1>');
    }
    if (anoContratacaoNum <= 1960) {
        return resposta.send('<h1>Erro: Ano de contratação deve ser um inteiro válido maior que 1960.</h1>');
    }
    if (matriculaNum <= 0) {
        return resposta.send('<h1>Erro: Matrícula deve ser um inteiro válido maior que zero.</h1>');
    }

        // Cálculo do reajuste
    let percentualReajuste;

    if (sexo.toUpperCase( ) == 'M') {
        if (idadeNum < 25) percentualReajuste = 0.05;
        else if (idadeNum < 40) percentualReajuste = 0.07;
        else percentualReajuste = 0.10;
    } 

else if (sexo.toUpperCase () == 'F') {
        if (idadeNum < 25) percentualReajuste = 0.07;
        else if (idadeNum < 40) percentualReajuste = 0.10;
        else percentualReajuste = 0.15;
    }

 else {
        return resposta.send('<h1>Erro: Sexo deve ser M ou F.</h1>');
    }

    const salarioReajustado = salarioBase * (1 + percentualReajuste);

    // Resposta dinâmica
    resposta.send(`
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Reajuste Salarial</title>
            
            <style>
              body{font-family: Arial, sans-serif; margin: 20px; background-color: lightblue;}
                .reajustado{font-size:20px; background-color: darkblue;color: white;border: 2px solid black;margin: 20px;padding: 20px}

            </style>
        </head>
        <body>
            <h1>Resultado do Reajuste Salarial</h1>
          
                <p>Matrícula: ${matricula}</p>
                <p>Idade ${idade} anos</p>
                <p>Sexo: ${sexo}</p>
                <p>Salário Base:R$ ${salarioBase}</p>
                <p>Ano de Contratação ${anoContratacao}</p>
                <p classe="reajustado"><strong>Salário Reajustado: R$</strong> ${salarioReajustado}</p>
           
        </body>
        </html>
    `);
});


server.listen(porta, host, () => {
    console.log(`Servidor escutando em http://${host}:${porta}`);

});
