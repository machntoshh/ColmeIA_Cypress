# ColmeIA Teste site usando Cypress

Um Teste criado pela equipe da ColmeIA para ver as habilidades de um QA, utilizando então um site próprio para a criação de uma automação para apontar possiveis erros no site, reportando então para ajuste. 

## Objetivo

Explorar o sistema, identificar comportamentos inesperados e registrar os problemas encontrados com clareza.

## Tecnologias Utilizadas

- Cypress
- JavaScript
- Node.js (para configuração)

## Como Rodar o Projeto

1. Clone o repositório:
```bash
   git clone https://github.com/seu-usuario/nome-do-repo.git
```
2. Instale as dependências:
```bash
   npm install
```
3. Abra o Cypress:
```bash
   npx cypress open
```

## Bugs Encontrados

### Bug 01 - Login usando credenciais corretas deve exibir mensagem no popup
- **Cenário:** Tela de login após utilização dos dados corretos (Login Page)
- **Passos para reprodução:**
  1. Acesse a página [X](https://teste-colmeia-qa.colmeia-corp.com/)
  2. Preencha o campo Email com o valor qa@test.com
  3. Preencha o campo Password com o valor 123456
  4. Clique no botão Entrar
- **Resultado esperado:** Entrada normal sem nenhum bloqueador ou mensagem
- **Resultado observado:** Um popup é lançado, mencionando que as credenciais estão incorretas
- **Severidade:** Média

### Bug 02 - Nenhum dropdown apareceu após clicar em "Candidato"
- **Cenário:** Tela de Dashboard, após o login usando credenciais corretas na página e clicar em "Candidato" (Home Page)
- **Passos para reprodução:**
  1. Acesse a página [X](https://teste-colmeia-qa.colmeia-corp.com/)
  2. Preencha o campo Email com o valor qa@test.com
  3. Preencha o campo Password com o valor 123456
  4. Clique no botão Entrar
  5. Dentro do Dashboard, clique na parte superior direita, onde está escrito "Candidato" com um dropdown
- **Resultado esperado:** Dropdown de opções aparece, mostrando usuário, opções e entre outros
- **Resultado observado:** Dropdown não aparece, como se o botão não fosse clicavel, mesmo sendo um
- **Severidade:** Crítico

### Bug 03 - Menu de Campanha não fechou após segundo clique no botão
- **Cenário:** Tela de Dashboard, após o login usando credenciais corretas na página e clicar em "Campanhas", o icone de megafone (Home Page)
- **Passos para reprodução:**
  1. Acesse a página [X](https://teste-colmeia-qa.colmeia-corp.com/)
  2. Preencha o campo Email com o valor qa@test.com
  3. Preencha o campo Password com o valor 123456
  4. Clique no botão Entrar
  5. Dentro do Dashboard, clique na esquerda, em um icone de megafone (Campanhas)
  6. Após abertura do menu, clique novamente no mesmo icone
- **Resultado esperado:** Menu de campanha abre e fecha normalmente
- **Resultado observado:** Menu de campanhas não fecha, sendo necessário um reload na página (F5)
- **Severidade:** Médio

### Bug 04 - Arquivar itens apaga os itens, sendo impossível recuperar
- **Cenário:** Tela de Dashboard, após o login usando credenciais corretas na página e clicar em "Campanhas", o icone de megafone e então clicar em "Bancos de dados" (Home Page)
- **Passos para reprodução:**
  1. Acesse a página [X](https://teste-colmeia-qa.colmeia-corp.com/)
  2. Preencha o campo Email com o valor qa@test.com
  3. Preencha o campo Password com o valor 123456
  4. Clique no botão Entrar
  5. Dentro do Dashboard, clique na esquerda, em um icone de megafone (Campanhas)
  6. Após abertura do menu, clique em "Bancos de dados"
  7. Clique então no botão a direita, chamado de "Criar"
  8. Escreva qualquer coisa e crie o item
  9. Após o item aparecer abaixo do menu, clique no pequeno botão azul claro, com um icone de "Arquivo"
  10. Após realizar isso, clique agora no botão superior esquerdo, na ponta do menu, um icone de caixinha preta
  11. Observe os itens arquivados
- **Resultado esperado:** Ao arquivar um item, ele deveria aparecer em arquivados
- **Resultado observado:** O item não aparece em arquivados, após clicar para arquivar ele some em ambas listas
- **Severidade:** Crítico

## Não Implementados (Para saber mais, /reports)
1. Botão de "Esqueceu sua senha" na tela de login
2. "Colmeia forms" no dashboard após o clique em campanhas
