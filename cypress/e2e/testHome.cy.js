describe('Teste dos componentes da homepage do app Colmeia (QA teste prático)', () => {
    beforeEach(() => {
    cy.visit('https://teste-colmeia-qa.colmeia-corp.com/dashboard');
  })
  it('Testar botão "Candidato"', () => {
    const erros = [];
    cy.contains('Candidato').click();
    cy.get('body').then(($body) => {
      // coloquei uns seletores de dropdown
      const seletoresDropdown = [
        '.dropdown-menu',
        '[class*="dropdown"]',
        '[class*="menu"]',
        '[role="menu"]',
        '[role="listbox"]',
        'ul.show',
        '.mat-menu-panel',
        '.cdk-overlay-container'
      ].join(', ');

      const dropdown = $body.find(seletoresDropdown).filter(':visible');

      if (dropdown.length === 0) {
        erros.push('Erro: Nenhum dropdown apareceu após clicar em "Candidato"');
      } else {
        cy.log('Dropdown abriu corretamente');
      }

      cy.then(() => {
        if (erros.length > 0) {
        throw new Error('Falhas encontradas:\n- ' + erros.join('\n- '));
      }
    });
  });
  })

// -----------------------------------------------------------------------------

    it('Teste Menu de campanhas', () => { 
        const erros = [];
        // vou usar uma var pra ficar mais fácil
        const botaoCampanha = 'a[routerlink="/dashboard/campanha"]';

        cy.get(botaoCampanha).click();

        cy.get('body').then(($body) => {
            const menuAberto = $body.find('a[href*="campanha"], [class*="sidebar"], [class*="submenu"], [class*="panel"]').filter(':visible');
            if (menuAberto.length === 0) {
            erros.push('Erro: Menu não abriu no primeiro clique');
            }
        });

        cy.get(botaoCampanha).click();
        cy.wait(500);

        cy.get('body').then(($body) => {
            const sublinks = $body.find(
            'a[href="/dashboard/campanha/bancos-de-dados"]'
            ).filter(':visible');

            if (sublinks.length > 0) {
            erros.push('Erro: Menu de Campanha não fechou após segundo clique no botão');
            } else {
            cy.log('Menu fechou corretamente');
            }
        });

         // Isso é para quando falhar o teste em si, mostrando então a mensagem de erro
        cy.then(() => {
            if (erros.length > 0) {
            throw new Error('Falhas encontradas:\n- ' + erros.join('\n- '));
            }
        });
        cy.log("Esperado: Deveria abrir e fechar normalmente em apenas um clique")
});

// -----------------------------------------------------------------------------
// uma grande sessão de testes rápidos
    it('Testar botão "Banco de dados"', () => {
        cy.get('a[routerlink="/dashboard/campanha"]').click()
        cy.contains('a', 'Bancos de dados').click();
    })
    it('Testar colocar itens no banco de dados', () => {
        cy.get('a[routerlink="/dashboard/campanha"]').click()
        cy.contains('a', 'Bancos de dados').click();

        cy.contains('button', 'Criar').click()
        cy.get('input[placeholder="Nome do item"]').click().type('Cypress')
        cy.contains('button', 'Salvar').click()
        cy.get('td').contains('Cypress')

        cy.contains('button', 'Criar').click()
        cy.get('input[placeholder="Nome do item"]').click().type('Automação')
        cy.contains('button', 'Salvar').click()
        cy.get('td').contains('Automação')

        cy.contains('button', 'Criar').click()
        cy.get('input[placeholder="Nome do item"]').click().type('Legal')
        cy.contains('button', 'Salvar').click()
        cy.get('td').contains('Legal')
    })

    it('Testar colocar itens no banco de dados e apagar', () => {
        cy.get('a[routerlink="/dashboard/campanha"]').click()
        cy.contains('a', 'Bancos de dados').click();

        cy.contains('button', 'Criar').click()
        cy.get('input[placeholder="Nome do item"]').click().type('apaga')
        cy.contains('button', 'Salvar').click()
        cy.get('td').contains('apaga')
        cy.get('button[title="Apagar"]').click()

        cy.contains('button', 'Criar').click()
        cy.get('input[placeholder="Nome do item"]').click().type('Apagar')
        cy.contains('button', 'Salvar').click()
        cy.get('td').contains('Apagar')
        cy.get('button[title="Apagar"]').click()

        cy.contains('button', 'Criar').click()
        cy.get('input[placeholder="Nome do item"]').click().type('Delete')
        cy.contains('button', 'Salvar').click()
        cy.get('td').contains('Delete')
        cy.get('button[title="Apagar"]').click()
    })

    it('Testar colocar itens no banco de dados e arquivar', () => {
        const erros = [];

        cy.get('a[routerlink="/dashboard/campanha"]').click()
        cy.contains('a', 'Bancos de dados').click();

        cy.contains('button', 'Criar').click()
        cy.get('input[placeholder="Nome do item"]').click().type('arquivo')
        cy.contains('button', 'Salvar').click()
        cy.get('td').contains('arquivo')
        cy.get('button[title="Arquivar"]').click()

        cy.contains('button', 'Criar').click()
        cy.get('input[placeholder="Nome do item"]').click().type('Arquivar')
        cy.contains('button', 'Salvar').click()
        cy.get('td').contains('Arquivar')
        cy.get('button[title="Arquivar"]').click()

        cy.contains('button', 'Criar').click()
        cy.get('input[placeholder="Nome do item"]').click().type('archive')
        cy.contains('button', 'Salvar').click()
        cy.get('td').contains('archive')
        cy.get('button[title="Arquivar"]').click()

        cy.get('button:has(path[d*="M20 2H4c-1 0-2"])').click()
        const itensEsperados = ['arquivo', 'Arquivar', 'archive'];
        cy.get('body').then(($body) => {
        itensEsperados.forEach((item) => {
            if (!$body.text().includes(item)) {
                erros.push(`Erro: "${item}" não foi encontrado dentro do arquivo`);
            }
        });
    });
    // Isso é para quando falhar o teste em si, mostrando então a mensagem de erro
        cy.then(() => {
            if (erros.length > 0) {
                throw new Error('Falhas encontradas:\n- ' + erros.join('\n- '));
            }
        });
        cy.log('Esperado: Itens arquivados deveriam aparecer na sessão de arquivado')
    })
    // Feature não implementada
    it.skip("Testar colmeia forms - Não implementado", () => {
        cy.get('a[routerlink="/dashboard/campanha"]').click()
        cy.contains('a', 'Colmeia Forms').click();
    })
})