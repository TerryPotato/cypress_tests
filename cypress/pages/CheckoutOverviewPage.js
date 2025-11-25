class CheckoutOverviewPage {
  elements = {
    finishBtn: () => cy.get('[data-test="finish"]')
  }
  finishOrder() {
    this.elements.finishBtn().click();
  }
}

export const checkoutOverviewPage = new CheckoutOverviewPage();
