import logininfo from '../fixtures/logininfos.json'

describe('Teste de Login aplicação Colmeia (QA teste prático)', () => {
  beforeEach(() => {
    cy.visit('https://teste-colmeia-qa.colmeia-corp.com/');
  })

  it('Exibir formulário de login corretamente', () => {
    cy.get('input[type="email"]')
    .should('be.visible')
    .and('be.empty')

    cy.get('#password')
    .should('be.visible')
    .and('have.attr', 'type', 'password')
  })

// -----------------------------------------------------------------------------
  
  it('Testar mensagem de campo obrigatório', () => {
    cy.get('[name="email"]').click()
    cy.get('#password').click()
    cy.get('.h-full').click()
  })

// -----------------------------------------------------------------------------

  it('Checar se o campo e-mail recebe outra formatação', () => {
    cy.get('[name="email"]')
      .click()
      .type('aeaeaeaeaeaaaaaaaeaeaeaeaeaeaeaeaeaeaeaeaeaeaeaeaeaeaeaeaeaeaeaea')
  })

// -----------------------------------------------------------------------------

  it('Errar email e senha', () => {
    cy.get('[name="email"]').click().type('emailerrado@mail.com')
    cy.get('#password').click().type('1234567890')
    cy.get('button[type="submit"]').click()
  })

// -----------------------------------------------------------------------------

  it('Testar vários emails e senhas', () => {
    cy.wrap(logininfo).each((param) => {
      if (param.email) {
        cy.get('input[type="email"]').clear().type(param.email);
      }
      if (param.senha) {
        cy.get('#password').clear().type(param.senha);
      }
      cy.get('button[type="submit"]').click();
    });
  })

// -----------------------------------------------------------------------------
 // Feature não implementada
  it.skip('Testar botão de "Esqueceu sua senha" - link sem destino', () => {
    cy.contains('a', 'Esqueceu sua senha?').click();
  });

// -----------------------------------------------------------------------------

  it('Login com usando credenciais corretas deve exibir mensagem correta no popup', () => {
  const erros = [];
  const mensagemEsperada = 'Login realizado'; // ajuste para o texto correto

  cy.get('input[type="email"]').clear().type('qa@test.com');
  cy.get('#password').clear().type('123456');
  cy.get('button[type="submit"]').click();

  cy.get('.fixed > .flex-col')
    .contains('p', 'Seu login está incorreto, quer continuar?')
    .should('be.visible')
    .invoke('text')
    .then((textoPopup) => {
      const texto = textoPopup.trim();
      cy.log(`Mensagem recebida: "${texto}"`);

      if (texto !== mensagemEsperada) {
        erros.push( // pra ficar organizado
          `Mensagem do popup incorreta.\n` +
          ` Esperado: "${mensagemEsperada}"\n` +
          ` Recebido: "${texto}"`
        );
      }
    });

  // Isso é para quando falhar o teste em si, mostrando então a mensagem de erro
  cy.then(() => {
    if (erros.length > 0) {
      throw new Error('Soft assertions falharam:\n- ' + erros.join('\n- '));
    }
  });
});

// -----------------------------------------------------------------------------

  it('Testar credenciais corretas', () => {
    cy.get('[name="email"]').click().type('qa@test.com')
    cy.get('#password').click().type('123456')
    cy.get('button[type="submit"]').click()
    cy.get('.fixed > .flex-col > .flex')
    .contains('button', 'Continuar')
    .click()
  })
})