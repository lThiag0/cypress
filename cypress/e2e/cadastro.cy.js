describe('Função de Cadastro ', () => {

  beforeEach(() => {
    cy.visit('http://localhost:3000/cadastro')
  })

  it('Fazer cadastro', () => {
    // Primeira Etapa
    cy.get('[data-test="inputNome"]').type('Thiago Teste')
    cy.get('[data-test="inputCNPJ"]').type('12345678900')
    cy.get('[data-test="inputEmail"]').type(`thiago${Date.now()}@teste.com`)
    cy.get('[data-test="inputSenha"]').type('123456')
    cy.get('[data-test="inputSenhaVerificada"]').type('123456')
    cy.get('button[type="submit"]').click()
    cy.contains('Agora, os dados técnicos:').should('be.visible')

    // Segunda Etapa
    cy.get('[data-test="inputTelefone"]').type('21331231')
    cy.get('[data-test="inputCEP"]').type('64200111')
    cy.get('[data-test="inputRua"]').type(`Rua ${Date.now()}`)
    cy.get('[data-test="inputNumero"]').type('1010')
    cy.get('[data-test="inputComplemento"]').type('casa')
    cy.get('[data-test="inputEstado"]').type('Piaui')
    cy.get('button[type="submit"]').click()
    cy.contains('Faça login em sua conta').should('be.visible')
  })
})
