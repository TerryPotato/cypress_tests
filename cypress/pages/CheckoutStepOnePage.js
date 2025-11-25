class CheckoutStepOnePage {
  elements = {
    nameField: () => cy.get('[data-test="firstName"]'),
    lastField: () => cy.get('[data-test="lastName"]'),
    zipField: () => cy.get('[data-test="postalCode"]'),
    continueBtn: () => cy.get('[data-test="continue"]')
  }

  fillMyInfo() {
    // info del checkou
    this.elements.nameField().type('Pamela');
    this.elements.lastField().type('Prados');
    this.elements.zipField().type('96980');
    this.elements.continueBtn().click();
  }
}

export const checkoutStepOnePage = new CheckoutStepOnePage();
