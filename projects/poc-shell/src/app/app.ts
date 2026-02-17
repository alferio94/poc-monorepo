import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div style="min-height: 100vh; background: #1A1A1A; color: white; font-family: 'JetBrains Mono', monospace;">
      <nav style="padding: 16px 24px; background: #212121; display: flex; gap: 16px; align-items: center;">
        <h1 style="font-family: 'Oswald', sans-serif; color: #FF6B35; margin: 0;">POC_MONOREPO</h1>
        <a routerLink="/" style="color: #777; text-decoration: none;">home</a>
        <a routerLink="/remote" style="color: #FF6B35; text-decoration: none;">cargar_remote</a>
      </nav>
      <main style="padding: 24px;">
        <router-outlet />
      </main>
    </div>
  `,
})
export class App {}
