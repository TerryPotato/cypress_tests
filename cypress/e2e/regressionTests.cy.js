import { loginPage } from "../pages/LoginPage";
import { inventoryPage } from "../pages/InventoryPage";
import { cartPage } from "../pages/CartPage";
import { checkoutStepOnePage } from "../pages/CheckoutStepOnePage";
import { checkoutOverviewPage } from "../pages/CheckoutOverviewPage";
import { checkoutCompletePage } from "../pages/CheckoutCompletePage";

describe('Regression Suite - pruebas más completas pa evitar regresiones', () => {

  before(() => {
    cy.log('Running regression tests...');
  });

  beforeEach(() => {
    loginPage.open();
    loginPage.doLogin('standard_user', 'secret_sauce');
  });
  after(() => {
    cy.log('Regression suite done.');
  });

  // INVENTORY TESTS
  it('Add varios productos (quick check)', () => {
    cy.get('[data-test*="add-to-cart"]').each(($el) => {
      cy.wrap($el).click();
    });
    inventoryPage.elements.cartCount().should('have.text', '6');
  });

  it('Go to cart from top icon', () => {
    cy.get('[data-test="shopping-cart-link"]').click();
    cartPage.checkLoaded();
  });

  it('Remove one product and check count', () => {
    inventoryPage.elements.addBackpack().click();
    cy.get('[data-test="remove-sauce-labs-backpack"]').click();
    inventoryPage.elements.cartCount().should('not.exist');
  });

  it('Check product names exist', () => {
    cy.get('[data-test="inventory-item-name"]').should('have.length.greaterThan', 0);
  });

  it('Sorting dropdown visible', () => {
    cy.get('[data-test="product-sort-container"]').should('be.visible');
  });

  // CART / CHECKOUT
  it('Cart shows right item', () => {
    inventoryPage.elements.addBackpack().click();
    inventoryPage.elements.cartIcon().click();
    cy.get('[data-test="inventory-item-name"]').should('contain', 'Backpack');
  });

  it('Checkout btn moves to step 1', () => {
    inventoryPage.elements.cartIcon().click();
    cy.get('[data-test="checkout"]').click();
    checkoutStepOnePage.elements.nameField().should('be.visible');
  });

  it('Error si inputs vacíos', () => {
    inventoryPage.elements.cartIcon().click();
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('contain', 'First Name is required');
  });

  it('Fill checkout info con mis datos', () => {
    inventoryPage.elements.cartIcon().click();
    cy.get('[data-test="checkout"]').click();
    checkoutStepOnePage.fillMyInfo();
    cy.get('.title').should('contain', 'Overview');
  });

  it('Finish complete order', () => {
    inventoryPage.elements.addBackpack().click();
    inventoryPage.elements.cartIcon().click();
    cy.get('[data-test="checkout"]').click();
    checkoutStepOnePage.fillMyInfo();
    checkoutOverviewPage.finishOrder();
    checkoutCompletePage.confirmOrder();
  });

});
