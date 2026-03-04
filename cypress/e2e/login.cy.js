describe("Saucedemo 登录", () => {
  const validUser = {
    username: "standard_user",
    password: "secret_sauce",
  };

  beforeEach(() => {
    cy.visit("/");
  });

  it("使用正确账号密码应登录成功并进入商品列表页", () => {
    cy.get("[data-test=username]").type(validUser.username);
    cy.get("[data-test=password]").type(validUser.password);
    cy.get("[data-test=login-button]").click();

    // 登录成功后应跳转到商品列表页
    cy.url().should("include", "/inventory.html");
    cy.get("[data-test=inventory-container]").should("be.visible");
    cy.get(".inventory_list").should("be.visible");
  });
});
