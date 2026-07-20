// ***********************************************************
// This example support/index.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
// import './commands'
import '@percy/cypress'

Cypress.Commands.add('ResponsiveScreenshots', (PercyName, scope = null, currentViewport = null, showFooter = false) => {
  // This function is called to get 3 screenshots. Syntax to call it is:
  // cy.ResponsiveScreenshots('{Screenshot name}', '{element identifier (eg .header-class)}', '{viewport to return to}');

  // Ensure scope is a CSS selector string, not a jQuery object
  const scopeSelector = scope && scope.jquery ? Cypress.$(scope).selector : scope;

  // Define percyCSS. If footer should be hidden (its hidden by default unless `true` is passed in by a test)
  const percyCSS = !showFooter ? '#footercontent { display: none !important; }' : undefined;

  // Desktop Screenshot
  cy.viewport(1280, 800);
  cy.wait(1000);
  cy.percySnapshot(`${PercyName} - Desktop`, {
    widths: [1280],
    scope: scopeSelector,
    percyCSS: percyCSS,
  });

  // Mobile Screenshot
  cy.viewport(428, 926);
  cy.wait(1000);
  cy.percySnapshot(`${PercyName} - Mobile`, {
    widths: [428],
    scope: scopeSelector,
    percyCSS: percyCSS,
  });

  // Tablet Screenshot
  cy.viewport(768, 1024);
  cy.wait(1000);
  cy.percySnapshot(`${PercyName} - Tablet`, {
    widths: [768],
    scope: scopeSelector,
    percyCSS: percyCSS,
  });

  // Reset viewport to desktop (or passed value if it's a named preset)
  cy.viewport(currentViewport ? currentViewport : 1280, currentViewport ? undefined : 800);
});

// Alternatively you can use CommonJS syntax:
// require('./commands')