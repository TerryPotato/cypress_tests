// Inventario - basically the product list page
class InventoryPage {
  elements = {
    title: () => cy.get('.title'),
    cartIcon: () => cy.get('.shopping_cart_link'),
    addBackpack: () => cy.get('[data-test="add-to-cart-sauce-labs-backpack"]'),
    cartCount: () => cy.get('.shopping_cart_badge')
  }
  checkLoaded() {
    // quick check para ver si cargo
    this.elements.title().should('contain', 'Products');
  }
}

export const inventoryPage = new InventoryPage();
