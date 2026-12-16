describe('Personal activity journal', () => {
  // Open a fresh journal page before each test.
  beforeEach(() => {
    cy.openJournal()
  })

  // Save a resource through the API and verify it is restored after a reload.
  function saveAndReload(resource: string, label: string, title: string) {
    cy.intercept('POST', '/api/' + resource).as('create')
    cy.contains('button', 'Save ' + label).click()
    cy.wait('@create').its('response.statusCode').should('equal', 201)
    cy.contains(title).should('be.visible')
    // Meetings can fall back to local storage. Only the API should restore this card.
    cy.clearLocalStorage()
    cy.reload()
    cy.wait(['@meetings', '@work', '@tasks'])
    cy.contains(title).should('be.visible')
  }

  // Delete a resource through the API and verify it remains absent after a reload.
  function deleteAndReload(resource: string, label: string, title: string) {
    cy.intercept('DELETE', '/api/' + resource + '/*').as('remove')
    cy.get('button[aria-label="Delete ' + label + ' ' + title + '"]')
      .should('be.visible')
      .find('.pf-v6-c-button__text').should('be.visible').and('have.text', 'Delete')
      .click()
    cy.wait('@remove').its('response.statusCode').should('equal', 204)
    cy.contains(title).should('not.exist')
    cy.reload()
    cy.wait(['@meetings', '@work', '@tasks']).then((requests) => {
      const list = requests.find(({ request }) => request.url.endsWith('/api/' + resource))
      expect(list?.response?.body.items).to.deep.equal([])
    })
    cy.contains(title).should('not.exist')
  }

  // Verify meeting creation, persistence, search, and deletion.
  it('saves, searches and deletes a meeting', () => {
    cy.contains('No meetings found.').should('be.visible')
    cy.contains('button', 'Add meeting').click()
    cy.get('#meeting-title').type('Sprint review')
    cy.get('#meeting-date').type('2026-12-14')
    cy.get('#meeting-participants').type('Sam and Jo')
    cy.get('#meeting-discussion').type('Coverage')
    cy.get('#meeting-outcome').type('Schedule demo')
    saveAndReload('meetings', 'meeting', 'Sprint review')
    cy.contains('Participants: Sam and Jo').should('be.visible')
    cy.get('[placeholder="Search meetings"]').type('unrelated')
    cy.contains('Sprint review').should('not.exist')
    cy.get('[placeholder="Search meetings"]').clear().type('DEMO')
    cy.contains('Sprint review').should('be.visible')
    deleteAndReload('meetings', 'meeting', 'Sprint review')
  })

  // Verify completed work creation, status/result display, persistence, and deletion.
  it('saves and deletes completed work', () => {
    cy.contains('button', 'Add work entry').click()
    cy.get('#work-title').type('Browser checks')
    cy.get('#work-date').type('2026-12-14')
    cy.get('#work-status').should('have.value', 'in_progress').select('done')
    cy.get('#work-activity').type('Checked journal')
    cy.get('#work-approach').type('Cypress')
    cy.get('#work-result').type('Verified reload')
    saveAndReload('work-entries', 'work entry', 'Browser checks')
    cy.contains('Status: Done').should('be.visible')
    cy.contains('Result: Verified reload').should('be.visible')
    deleteAndReload('work-entries', 'work entry', 'Browser checks')
  })

  // Verify planned task creation, detail display, persistence, and deletion.
  it('saves and deletes a planned task', () => {
    cy.contains('button', 'Add future task').click()
    cy.get('#task-title').type('Prepare demo')
    cy.get('#task-details').type('Select examples')
    cy.get('#task-deadline').type('2027-01-10')
    saveAndReload('tasks', 'future task', 'Prepare demo')
    cy.contains('Deadline: 2027-01-10').should('be.visible')
    cy.contains('Status: Planned').should('be.visible')
    deleteAndReload('tasks', 'future task', 'Prepare demo')
  })

  // Verify a failed task save preserves the draft and allows another section to open.
  it('keeps a failed task draft and allows another section to open', () => {
    cy.intercept('POST', '/api/tasks', { statusCode: 503 })
    cy.contains('button', 'Add future task').click()
    cy.get('#task-title').type('Keep this draft')
    cy.get('#task-deadline').type('2027-01-10')
    cy.contains('button', 'Save future task').click()
    cy.contains('Future task could not be saved.').should('be.visible')
    cy.contains('button', 'Add meeting').click()
    cy.get('#meeting-title').should('be.visible')
    cy.get('#task-title').should('have.value', 'Keep this draft')
  })
})

// Verify the phone layout and cancelling a meeting draft.
it('stacks the sections on a phone and discards a cancelled draft', () => {
  cy.viewport(390, 844)
  cy.openJournal()
  cy.get('h2').should((headings) => {
    const [meetings, work, tasks] = headings.toArray().map((heading) => heading.getBoundingClientRect())
    expect(work.top).to.be.greaterThan(meetings.bottom)
    expect(tasks.top).to.be.greaterThan(work.bottom)
  })
  cy.contains('button', 'Add meeting').click()
  cy.get('#meeting-title').click()
  cy.press(Cypress.Keyboard.Keys.TAB)
  cy.focused().should('have.id', 'meeting-date')
  cy.get('#meeting-title').type('Discard me')
  cy.contains('button', 'Cancel').click()
  cy.contains('button', 'Add meeting').click()
  cy.get('#meeting-title').should('have.value', '')
})

