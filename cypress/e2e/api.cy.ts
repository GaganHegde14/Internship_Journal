describe('Journal API', () => {
  const records = {
    meetings: { title: 'Review', meetingDate: '2026-12-14', participants: 'Sam' },
    'work-entries': { title: 'Tests', workDate: '2026-12-14', activity: 'Write tests', status: 'in_progress' },
    tasks: { title: 'Demo', deadline: '2026-12-15', status: 'planned' },
  }

  for (const [resource, record] of Object.entries(records)) {
    const url = '/api/' + resource

    it('creates, lists and deletes ' + resource, () => {
      cy.request('POST', url, record).then(({ status, body }) => {
        expect(status).to.equal(201)
        expect(body.item).to.include(record)
        expect(body.item.id).to.match(/^[a-f0-9]{24}$/)
        expect(body.item).not.to.have.property('_id')
        cy.request(url).its('body.items').should('deep.equal', [body.item])
        const path = url + '/' + body.item.id
        cy.request('DELETE', path).its('status').should('equal', 204)
        cy.request(url).its('body.items').should('be.empty')
        cy.request({ method: 'DELETE', url: path, failOnStatusCode: false })
          .its('status').should('equal', 404)
      })
    })

    it('rejects blank titles and invalid IDs for ' + resource, () => {
      cy.request({ method: 'POST', url, body: { ...record, title: '  ' }, failOnStatusCode: false })
        .then(({ status, body }) => {
          expect(status).to.equal(400)
          expect(body.error.code).to.equal('INVALID_INPUT')
        })
      cy.request({ method: 'DELETE', url: url + '/invalid', failOnStatusCode: false })
        .its('status').should('equal', 400)
      cy.request(url).its('body.items').should('be.empty')
    })
  }
})
