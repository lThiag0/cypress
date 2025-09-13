describe('Função de Login', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/login')
  })

  it('Veifica se é o login', () => {
    cy.get('[data-test="inputLoginEmail"]').should('be.visible')
    cy.get('[data-test="inputLoginSenha"]').should('be.visible')
    cy.get('[data-test="botaoTeste"]').should('be.visible')
  })

  it('Fazer login com credenciais válidas', () => {
    cy.get('[data-test="inputLoginEmail"]').type('admin@voll.med')
    cy.get('[data-test="inputLoginSenha"]').type('123456')
    cy.get('[data-test="botaoTeste"]').click()

    cy.contains('Área Administrativa').should('be.visible')
    cy.contains('Consultas do Dia').should('be.visible')
  })
})
