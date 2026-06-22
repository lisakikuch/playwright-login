import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    readonly page: Page;

    readonly ontarioTrustedButton: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly createAccountButton: Locator;
    readonly forgotPasswordLink: Locator;
    readonly supportLink: Locator;
    readonly usernameRequiredMessage: Locator;
    readonly passwordRequiredMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.ontarioTrustedButton = page.getByRole('button', {
            name: /ontario trusted account/i
        });

        this.emailInput = page.getByRole('textbox', { 
            name: /email, phone, or username/i 
        });

        this.passwordInput = page.locator('input[type="password"]');

        this.loginButton = page.getByRole('button', {
            name: /^login$/i
        });

        this.createAccountButton = page.getByRole('button', {
            name: /create an account/i
        });

        this.forgotPasswordLink = page.getByText(
            /forgot password/i
        );

        this.supportLink = page.getByText(
            /contact support/i
        );

        this.usernameRequiredMessage = page.getByText(
            'Please enter your username'
        );

        this.passwordRequiredMessage = page.getByText(
            'Please enter your password'
        );
    }

    async goto() {
        await this.page.goto('/#/');
    }

    async login(username: string, password: string) {
        await this.emailInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async expectLoginFormVisible() {
        await expect(this.emailInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.loginButton).toBeVisible();
    }
}