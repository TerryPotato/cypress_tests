class CheckoutCompletePage {
  elements = {
    msg: () => cy.get('.complete-header')
  }
  confirmOrder() {
    this.elements.msg().should('contain', 'Thank you');
  }
}

export const checkoutCompletePage = new CheckoutCompletePage();
