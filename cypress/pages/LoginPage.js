class LoginPage {
  elements = {
    userField: () => cy.get('#user-name'),
    passField: () => cy.get('#password'),
    loginBtn: () => cy.get('#login-button')
  }

  open() {
    cy.visit('https://www.saucedemo.com');
  }

  doLogin(user, pass) {
    this.elements.userField().type(user);
    this.elements.passField().type(pass);
    this.elements.loginBtn().click();
  }
}
export const loginPage = new LoginPage();
