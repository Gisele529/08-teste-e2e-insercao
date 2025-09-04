describe('Practice Test Automation - Login (versão alternativa)', () => {
  const urlLogin = 'https://practicetestautomation.com/practice-test-login/';
  const urlSuccess = '/logged-in-successfully/';
 
  // Funções auxiliares para reduzir repetição
  const preencherLogin = (usuario, senha) => {
    cy.get('#username').clear().type(usuario);
    cy.get('#password').clear().type(senha, { log: false });
    cy.get('#submit').should('be.enabled').click();
  };
 
  beforeEach(() => {
    cy.visit(urlLogin);
    cy.location('pathname').should('include', 'practice-test-login');
  });
 
  it('✅ Deve permitir login com credenciais corretas', () => {
    preencherLogin('student', 'Password123');
 
    cy.location('pathname', { timeout: 10000 }).should('include', urlSuccess);
    cy.contains('Congratulations student. You successfully logged in!').should('exist');
    cy.contains('Log out').should('exist');
    cy.screenshot('alt-login-sucesso');
  });
 
  it('❌ Deve exibir erro ao usar usuário inválido', () => {
    preencherLogin('usuarioErrado', 'Password123');
 
    cy.location('pathname').should('include', 'practice-test-login');
    cy.get('body').should('contain.text', 'Your username is invalid!');
    cy.screenshot('alt-login-usuario-invalido');
  });
 
  it('❌ Deve exibir erro ao usar senha inválida', () => {
    preencherLogin('student', 'SenhaErrada');
 
    cy.location('pathname').should('include', 'practice-test-login');
    cy.get('body').should('contain.text', 'Your password is invalid!');
    cy.screenshot('alt-login-senha-invalida');
  });
});