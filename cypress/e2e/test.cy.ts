



describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://rent.bilalmancer.com');
    cy.get('.login-btn').click();
    cy.get('#email').type("abdelfetahmancer@gmail.com");
    cy.get('#password').type("bilal1996$");
    cy.get('.login-btn').click()
  })
})