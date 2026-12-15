import { mount } from 'cypress/react'
import MeetingForm from '../../client/src/components/MeetingForm'
import WorkForm from '../../client/src/components/WorkForm'
import FutureTaskForm from '../../client/src/components/FutureTaskForm'
import WorkSection from '../../client/src/components/WorkSection'

describe('Journal forms', () => {
  for (const [name, Form] of [
    ['meeting', MeetingForm],
    ['work', WorkForm],
    ['task', FutureTaskForm],
  ] as const) {
    it('blocks incomplete ' + name + ' drafts and allows cancel', () => {
      mount(<Form onSave={cy.stub().as('save')} onCancel={cy.stub().as('cancel')} />)
      cy.get('label[for="' + name + '-title"]').should('be.visible')
      cy.get('#' + name + '-title').type('Unfinished draft')
      cy.get('button[type="submit"]').click()
      cy.get('@save').should('not.have.been.called')
      cy.contains('button', 'Cancel').click()
      cy.get('@cancel').should('have.been.calledOnce')
    })
  }

  it('retains the work draft while saving and after a failure', () => {
    cy.intercept('GET', '/api/work-entries', { items: [] })
    let started = false
    let finishRequest: () => void
    const pending = new Promise<void>((resolve) => { finishRequest = resolve })
    cy.intercept('POST', '/api/work-entries', async (req) => {
      started = true
      await pending
      req.reply(503)
    }).as('saveWork')
    mount(<WorkSection />)
    cy.contains('button', 'Add work entry').click()
    cy.get('#work-title').type('Retry this')
    cy.get('#work-date').type('2026-12-14')
    cy.get('#work-activity').type('Review results')
    cy.contains('button', 'Save work entry').click()
    cy.wrap(null).should(() => expect(started).to.equal(true))
    cy.get('#work-title').should('have.value', 'Retry this')
    cy.then(() => finishRequest())
    cy.wait('@saveWork')
    cy.contains('Work entry could not be saved.').should('be.visible')
    cy.get('#work-activity').should('have.value', 'Review results')
  })
})

