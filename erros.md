# Prática — Projeto com erro de hospedagem

## Erros encontrados

1. O projeto não possui o script start no package.json.
2. A porta está fixa em 3000 e não utiliza process.env.PORT.
Criado o arquivo .env com a variável APP_MESSAGE


## Correções realizadas

- Adicionado o script start.
- Alterada a porta para process.env.PORT || 3000.
- Criado o arquivo .env com a variável APP_MESSAGE.

## Teste local

Após as correções o servidor iniciou corretamente, a página inicial abriu normalmente e a rota /api/status retornou uma resposta JSON com sucesso.

## Conclusão

Os problemas encontrados foram corrigidos e o projeto voltou a funcionar. As alterações feitas permitem que ele seja executado no computador e também em uma plataforma de hospedagem.