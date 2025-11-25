import { loginPage } from "../pages/LoginPage";
import { inventoryPage } from "../pages/InventoryPage";
import { cartPage } from "../pages/CartPage";
import { checkoutStepOnePage } from "../pages/CheckoutStepOnePage";
import { checkoutOverviewPage } from "../pages/CheckoutOverviewPage";
import { checkoutCompletePage } from "../pages/CheckoutCompletePage";

describe('Smoke Suite - cosas básicas nomás pa validar build', () => {
  
  before(() => {
    cy.log('Starting smoke tests...');
  });

  beforeEach(() => {
    loginPage.open();
    loginPage.doLogin('standard_user', 'secret_sauce');
  });

  after(() => {
    cy.log('Finished smoke suite');
  });

  // INVENTORY PAGE
  it('Inventory loads ok', () => {
    inventoryPage.checkLoaded();
  });

  it('Add one product to cart', () => {
    inventoryPage.elements.addBackpack().click();
    inventoryPage.elements.cartCount().should('have.text', '1');
  });

  it('Cart icon visible', () => {
    inventoryPage.elements.cartIcon().should('be.visible');
  });

  it('Navigate to cart', () => {
    inventoryPage.elements.cartIcon().click();
    cartPage.checkLoaded();
  });

  it('Title should be Products', () => {
    inventoryPage.elements.title().should('contain', 'Products');
  });

  // CART PAGE
  it('Cart shows title', () => {
    inventoryPage.elements.cartIcon().click();
    cartPage.elements.title().should('contain', 'Your Cart');
  });

  it('Checkout btn visible', () => {
    inventoryPage.elements.cartIcon().click();
    cartPage.elements.checkoutBtn().should('be.visible');
  });

  it('Checkout btn enabled', () => {
    inventoryPage.elements.cartIcon().click();
    cartPage.elements.checkoutBtn().should('be.enabled');
  });

  it('Go to step one checkout', () => {
    inventoryPage.elements.cartIcon().click();
    cartPage.elements.checkoutBtn().click();
    checkoutStepOnePage.elements.nameField().should('be.visible');
  });

  it('Firstname field visible', () => {
    inventoryPage.elements.cartIcon().click();
    cartPage.elements.checkoutBtn().click();
    checkoutStepOnePage.elements.nameField().should('be.visible');
  });

});
