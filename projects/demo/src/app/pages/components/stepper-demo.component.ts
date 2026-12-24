import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StepperComponent, StepComponent, IconComponent, ButtonComponent } from 'valence-ui';
import { DocCodeComponent } from '../../shared/doc-code/doc-code.component';
import { DocApiTableComponent, ApiProperty, ApiEvent } from '../../shared/doc-code/doc-api-table.component';

@Component({
  selector: 'app-stepper-demo',
  standalone: true,
  imports: [CommonModule, StepperComponent, StepComponent, IconComponent, ButtonComponent, DocCodeComponent, DocApiTableComponent],
  template: `
    <div class="val-page-container">
      <h1>Stepper</h1>
      <p class="val-description">
        Guía a los usuarios paso a paso a través de flujos lineales de procesos, asistentes (wizards) o registros.
      </p>

      <!-- 1. BÁSICO -->
      <app-doc-code 
        title="1. Flujo Asistente (Wizard)"
        description="Sin linear, cualquier encabezado se puede elegir con clic o con el teclado."
        [htmlCode]="stepperHtml"
        [tsCode]="stepperTs">
        <div style="width: 100%;">
          <val-stepper ariaLabel="Pasos del asistente" [linear]="false">
            <val-step label="Cuenta">
              <div style="padding: 1.5rem; background: var(--val-surface-card, #ffffff); border-radius: 8px; border: 1px solid var(--val-surface-border, #e2e8f0); margin-top: 1rem;">
                <h3 style="margin-top: 0;">Paso 1: Datos de Usuario</h3>
                <p style="color: var(--val-text-muted, #64748b); font-size: 0.875rem;">Ingresa tu correo y define tus credenciales de acceso.</p>
              </div>
            </val-step>
            <val-step label="Perfil">
              <div style="padding: 1.5rem; background: var(--val-surface-card, #ffffff); border-radius: 8px; border: 1px solid var(--val-surface-border, #e2e8f0); margin-top: 1rem;">
                <h3 style="margin-top: 0;">Paso 2: Información Personal</h3>
                <p style="color: var(--val-text-muted, #64748b); font-size: 0.875rem;">Completa tus datos profesionales y preferencias de cuenta.</p>
              </div>
            </val-step>
            <val-step label="Finalizar">
              <div style="padding: 1.5rem; background: var(--val-surface-card, #ffffff); border-radius: 8px; border: 1px solid var(--val-surface-border, #e2e8f0); margin-top: 1rem; text-align: center;">
                <div style="margin-bottom: 0.5rem;">
                  <val-icon name="check-circle" size="3xl" color="success"></val-icon>
                </div>
                <h3 style="margin-top: 0;">¡Todo listo!</h3>
                <p style="color: var(--val-text-muted, #64748b); font-size: 0.875rem;">Tu proceso de configuración se ha completado con éxito.</p>
              </div>
            </val-step>
          </val-stepper>
        </div>
      </app-doc-code>

      <!-- 2. LINEAL CON BOTONES -->
      <app-doc-code
        title="2. Lineal: no se salta pasos"
        description="Con linear, un paso posterior se abre solo cuando todos los anteriores están completos. Volver siempre se puede. Los encabezados se manejan con el teclado: flechas, Inicio, Fin, Enter y Espacio."
        [htmlCode]="linearHtml"
        [tsCode]="linearTs">
        <div style="width: 100%;">
          <val-stepper ariaLabel="Pasos del registro" [linear]="true" [(selectedIndex)]="current">
            <val-step label="Cuenta" [completed]="done()[0]" [hint]="hintOf(0)"><p>Correo y contraseña.</p></val-step>
            <val-step label="Perfil" [completed]="done()[1]" [hint]="hintOf(1)"><p>Datos personales.</p></val-step>
            <val-step label="Confirmar" [hint]="hintOf(2)"><p>Revisa y confirma.</p></val-step>
          </val-stepper>
          <div style="display: flex; gap: 0.5rem; justify-content: flex-end; margin-top: 1rem;">
            <button val-button variant="outline-secondary" [disabled]="current() === 0" (onClick)="current.set(current() - 1)">Atrás</button>
            <button val-button [disabled]="current() === 2" (onClick)="advance()">Siguiente</button>
          </div>
        </div>
      </app-doc-code>

      <!-- 3. SOLO ENCABEZADOS -->
      <app-doc-code
        title="3. Solo los pasos (una página por paso)"
        description="Con showPanel en false se dibuja solo la lista de pasos, con aria-current en el actual. Con manualSelection el stepper avisa con stepSelect y quien lo usa decide, por ejemplo guardar y navegar."
        [htmlCode]="headersHtml">
        <div style="width: 100%;">
          <val-stepper ariaLabel="Pasos de la receta" [showPanel]="false" [linear]="false" [manualSelection]="true" [selectedIndex]="1" (stepSelect)="picked.set($event)">
            <val-step label="Ingredientes" [completed]="true" hint="Completo"></val-step>
            <val-step label="Preparación" hint="Actual"></val-step>
            <val-step label="Foto y publicar" hint="Pendiente" [disabled]="true"></val-step>
          </val-stepper>
          <p style="color: var(--val-text-muted, #64748b); font-size: 0.875rem;">Último paso elegido: {{ picked() ?? 'ninguno' }}</p>
        </div>
      </app-doc-code>

      <!-- API REFERENCE -->
      <app-doc-api-table 
        title="API Reference: StepperComponent"
        [properties]="stepperProperties"
        [events]="stepperEvents">
      </app-doc-api-table>
    </div>
  `
})
export class StepperDemoComponent {
  stepperHtml = `<val-stepper ariaLabel="Pasos del asistente" [linear]="false">
  <val-step label="Cuenta">
    <p>Contenido del paso 1.</p>
  </val-step>
  <val-step label="Perfil">
    <p>Contenido del paso 2.</p>
  </val-step>
  <val-step label="Confirmación">
    <p>Contenido del paso 3.</p>
  </val-step>
</val-stepper>`;

  stepperTs = `import { Component } from '@angular/core';
import { StepperComponent, StepComponent } from 'valence-ui';

@Component({
  standalone: true,
  imports: [StepperComponent, StepComponent],
  templateUrl: './my-component.html'
})
export class MyComponent {}`;

  readonly current = signal(0);
  readonly done = signal([false, false]);
  readonly picked = signal<number | null>(null);

  hintOf(index: number): string {
    if (index === this.current()) {
      return 'Actual';
    }
    return this.done()[index] ? 'Completo' : 'Pendiente';
  }

  advance(): void {
    this.done.update((done) => done.map((value, i) => value || i === this.current()));
    this.current.update((index) => index + 1);
  }

  linearHtml = `<val-stepper ariaLabel="Pasos del registro" [linear]="true" [(selectedIndex)]="current">
  <val-step label="Cuenta" [completed]="done()[0]"><p>Correo y contraseña.</p></val-step>
  <val-step label="Perfil" [completed]="done()[1]"><p>Datos personales.</p></val-step>
  <val-step label="Confirmar"><p>Revisa y confirma.</p></val-step>
</val-stepper>`;

  linearTs = `readonly current = signal(0);
readonly done = signal([false, false]);

advance(): void {
  // Completa el paso actual y avanza: con linear, el stepper no deja saltar pasos sin completar.
  this.done.update((done) => done.map((value, i) => value || i === this.current()));
  this.current.update((index) => index + 1);
}`;

  headersHtml = `<val-stepper ariaLabel="Pasos de la receta" [showPanel]="false" [linear]="false"
             [manualSelection]="true" [selectedIndex]="1" (stepSelect)="goTo($event)">
  <val-step label="Ingredientes" [completed]="true" hint="Completo"></val-step>
  <val-step label="Preparación" hint="Actual"></val-step>
  <val-step label="Foto y publicar" hint="Pendiente" [disabled]="true"></val-step>
</val-stepper>`;

  stepperProperties: ApiProperty[] = [
    { name: 'selectedIndex', type: 'number (model)', default: '0', description: 'Índice del paso activo (desde 0). Acepta [(selectedIndex)].' },
    { name: 'headerNavigation', type: 'boolean', default: 'true', description: 'Permite elegir un paso desde su encabezado (clic, Enter o Espacio).' },
    { name: 'linear', type: 'boolean', default: 'true', description: 'Un paso posterior se abre solo cuando todos los anteriores están completos. Volver siempre se puede.' },
    { name: 'manualSelection', type: 'boolean', default: 'false', description: 'Al elegir un encabezado solo se emite stepSelect; quien usa el stepper cambia selectedIndex.' },
    { name: 'showPanel', type: 'boolean', default: 'true', description: 'En false dibuja solo la lista de pasos (nav con aria-current), sin el contenido. Con headerNavigation en false, los pasos solo muestran el avance: no son botones ni paradas de Tab.' },
    { name: 'ariaLabel', type: 'string', default: '-', description: 'Nombre de la lista de pasos para lectores de pantalla.' },
    { name: 'optionalLabel', type: 'string', default: "'Optional'", description: 'Texto bajo un paso opcional.' },
    { name: 'val-step: completed / disabled / hint', type: 'boolean / boolean / string', default: 'false / false / -', description: 'Paso completo (muestra el check si no es el actual), paso que no se puede elegir, y una línea bajo la etiqueta.' }
  ];

  stepperEvents: ApiEvent[] = [
    { name: 'stepSelect', parameters: 'number', description: 'Se eligió un encabezado que se puede elegir.' },
    { name: 'selectedIndexChange', parameters: 'number', description: 'Cambió el paso activo.' }
  ];
}