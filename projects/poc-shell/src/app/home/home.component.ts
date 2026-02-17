import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div style="padding: 20px; background: #212121; border-radius: 16px; color: white; font-family: 'JetBrains Mono', monospace;">
      <h2 style="font-family: 'Oswald', sans-serif; color: white; margin: 0 0 8px;">SHELL_HOME</h2>
      <p style="margin: 0;">// este_es_el_host_del_monorepo</p>
      <p style="margin-top: 12px; color: #777;">Hace click en "cargar_remote" para ver el micro-frontend.</p>
    </div>
  `,
})
export class HomeComponent {}
