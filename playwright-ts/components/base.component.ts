import { Locator } from '@playwright/test';

export abstract class BaseComponent {
    constructor(protected readonly container: Locator) {}

    get locator(): Locator {
        return this.container;
    }

    protected get page() {
        return this.container.page();
    }

    async click(): Promise<void> {
        await this.container.click();
    }

    async getText(): Promise<string> {
        return await this.container.textContent() ?? '';
    }

    async getAttribute(name: string): Promise<string | null> {
        return this.container.getAttribute(name);
    }

    async waitUntilDisplayed(options?: { timeout?: number }): Promise<void> {
        await this.container.waitFor({ state: 'visible', timeout: options?.timeout });
    }

    async waitUntilHidden(options?: { timeout?: number }): Promise<void> {
        await this.container.waitFor({ state: 'hidden', timeout: options?.timeout });
    }

    async isVisible(): Promise<boolean> {
        return this.container.isVisible();
    }
}