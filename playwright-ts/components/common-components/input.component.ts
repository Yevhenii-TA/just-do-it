import { Locator } from "@playwright/test";
import { BaseComponent } from "../base.component";

export class InputComponent extends BaseComponent {
    constructor(container: Locator) {
        super(container);
    }

    async fill(text: string): Promise<void> {
        await this.container.fill(text);
    }
}