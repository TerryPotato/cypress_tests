class CartPage {
  elements = {
    title: () => cy.get('.title'),
    checkoutBtn: () => cy.get('[data-test="checkout"]')
  }

  checkLoaded() {
    this.elements.title().should('contain', 'Your Cart');
  }
}

export const cartPage = new CartPage();
