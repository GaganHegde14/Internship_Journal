import { mount } from 'cypress/react'
import MeetingForm from '../../client/src/components/MeetingForm'
import WorkForm from '../../client/src/components/WorkForm'
import FutureTaskForm from '../../client/src/components/FutureTaskForm'
import WorkSection from '../../client/src/components/WorkSection'

describe('Journal forms', () => {
  // Run required-field and cancel behavior checks against each journal form.
  for (const [name, Form, dateId] of [
    ['meeting', MeetingForm, 'meeting-date'],
    ['work', WorkForm, 'work-date'],
    ['task', FutureTaskForm, 'task-deadline'],
  ] as const) {
    it('blocks incomplete ' + name + ' drafts and allows cancel', () => {
      mount(<Form onSave={cy.stub().as('save')} onCancel={cy.stub().as('cancel')} />)
      cy.get('label[for="' + name + '-title"]').should('be.visible')
      cy.get('button[type="submit"]').click()
      cy.focused().should('have.id', name + '-title').and(($input) => {
        const input = $input[0] as HTMLInputElement
        expect(input.validity.valueMissing).to.equal(true)
        expect(input.validationMessage).not.to.equal('')
      })
      cy.get('@save').should('not.have.been.called')
      cy.get('#' + name + '-title').type('Unfinished draft')
      cy.get('button[type="submit"]').click()
      cy.focused().should('have.id', dateId).and(($input) => {
        const input = $input[0] as HTMLInputElement
        expect(input.validity.valueMissing).to.equal(true)
        expect(input.validationMessage).not.to.equal('')
      })
      cy.get('@save').should('not.have.been.called')
      cy.contains('button', 'Cancel').click()
      cy.get('@cancel').should('have.been.calledOnce')
    })
  }

  // Intentionally failing learning example: whitespace is rejected without feedback.
  it('shows an error when the meeting title contains only spaces', () => {
    mount(<MeetingForm onSave={cy.stub().as('save')} onCancel={cy.stub()} />)
    cy.get('#meeting-title').type('   ')
    cy.get('#meeting-date').type('2026-12-15')
    cy.get('#meeting-participants').type('Sam')
    cy.contains('button', 'Save meeting').click()
    cy.get('@save').should('not.have.been.called')
    cy.contains('Enter a meeting title.').should('be.visible')
  })

  // Verify a work draft stays open and retains entered values during and after a failed save.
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

