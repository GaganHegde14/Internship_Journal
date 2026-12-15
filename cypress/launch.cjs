// IDE terminals can set this flag, which makes Electron reject Cypress arguments.
delete process.env.ELECTRON_RUN_AS_NODE
require('../node_modules/cypress/bin/cypress')
