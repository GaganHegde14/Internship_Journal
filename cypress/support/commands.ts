declare namespace Cypress {
  interface Chainable {
    openJournal(): Chainable<void>
  }
}

Cypress.Commands.add('openJournal', () => {
  cy.intercept('GET', '/api/meetings').as('meetings')
  cy.intercept('GET', '/api/work-entries').as('work')
  cy.intercept('GET', '/api/tasks').as('tasks')
  cy.visit('/')
  cy.wait(['@meetings', '@work', '@tasks']).then((requests) => {
    for (const request of requests) expect(request.response?.statusCode).to.equal(200)
  })
})

