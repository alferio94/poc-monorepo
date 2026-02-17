import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div style="padding: 20px; background: #212121; border-radius: 16px; color: white; font-family: 'JetBrains Mono', monospace;">
      <h2 style="font-family: 'Oswald', sans-serif; color: #FF6B35; margin: 0 0 8px;">REMOTE_APP</h2>
      <p style="margin: 0;">// hello_from_remote_(monorepo)</p>
      <p style="margin-top: 12px;">Contador: {{ count() }}</p>
      <button
        (click)="increment()"
        style="margin-top: 12px; padding: 8px 16px; background: #FF6B35; color: #0D0D0D; border: none; border-radius: 16px; cursor: pointer; font-family: 'JetBrains Mono', monospace; font-weight: 600;">
        incrementar
      </button>
    </div>
  `,
})
export class App {
  count = signal(0);

  increment(): void {
    this.count.update(v => v + 1);
  }
}
