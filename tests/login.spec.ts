import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Page', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('renders all required elements', async () => {
    await loginPage.expectLoginFormVisible();

    await expect(
      loginPage.createAccountButton
    ).toBeVisible();

    await expect(
      loginPage.forgotPasswordLink
    ).toBeVisible();

    await expect(
      loginPage.supportLink
    ).toBeVisible();

    await expect(
      loginPage.ontarioTrustedButton
    ).toBeVisible();
  });

  test('Ontario Trusted Account button is visible', async () => {
    await expect(
      loginPage.ontarioTrustedButton
    ).toBeVisible();
  });

  test('shows validation when submitting empty form', async ({
    page
  }) => {
    await loginPage.loginButton.click();

    const emailValidation = page.locator(
      'text=/required|enter/i'
    );

    await expect(emailValidation.first()).toBeVisible();
  });

  test('shows error for invalid credentials', async ({
    page
  }) => {
    await loginPage.login(
      'invalid@test.com',
      'WrongPassword123!'
    );

    const errorMessage = page.locator(
      'text=/invalid|incorrect|failed|error/i'
    );

    await expect(errorMessage.first()).toBeVisible();
  });

  test('forgot password link navigates correctly', async ({
    page
  }) => {
    await loginPage.forgotPasswordLink.click();

    await expect(page).toHaveURL(/#\/reset_password_form/);
  });

  test('create account link navigates correctly', async ({
    page
  }) => {
    await loginPage.createAccountButton.click();

    await expect(page).toHaveURL(/#\/signup/);
  });

  test('contact support opens the education page in a new tab', async ({
    page,
    context
  }) => {
    const [supportTab] = await Promise.all([
      context.waitForEvent('page'),
      loginPage.supportLink.click()
    ]);

    await supportTab.waitForLoadState();
    await expect(supportTab).toHaveURL(/ca\.seamless\.md\/education\/241780/);
  });
});