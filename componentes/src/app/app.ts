import { Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Countdown } from './countdown/countdown';
import { ProgressBar } from './progress-bar/progress-bar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, Countdown, ProgressBar],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  @ViewChild('cd') cd!: Countdown;
  tiempoInicial = 10;
  progreso = 0;
  pausado = false;

  actualizarProgreso(valor: number) {
    this.progreso = ((this.tiempoInicial - valor) / this.tiempoInicial) * 100;
  }
  finDelConteo() { this.progreso = 100; this.pausado = false; }
  iniciar() { this.progreso = 0; this.pausado = false; this.cd.resetCountdown(); }
  togglePausa() { if (this.pausado) { this.cd.resume(); } else { this.cd.pause(); } this.pausado = !this.pausado; }
  reiniciar() { this.progreso = 0; this.pausado = false; this.cd.resetCountdown(); }
}
