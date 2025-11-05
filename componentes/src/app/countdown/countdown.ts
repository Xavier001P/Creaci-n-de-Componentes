import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-countdown',
  standalone: true,
  templateUrl: './countdown.html',
  styleUrls: ['./countdown.scss']
})
export class Countdown implements OnInit, OnChanges, OnDestroy {
  @Input() start = 10;
  @Output() onTick = new EventEmitter<number>();
  @Output() onComplete = new EventEmitter<void>();

  counter = 0;
  private timeoutRef: any;

  ngOnInit(): void { this.resetCountdown(); }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['start'] && !changes['start'].firstChange) { this.resetCountdown(); }
  }
  ngOnDestroy(): void { clearTimeout(this.timeoutRef); }

  resetCountdown(): void {
    clearTimeout(this.timeoutRef);
    this.counter = this.start;
    this.onTick.emit(this.counter);
    this.doCountdown();
  }
  private doCountdown(): void { this.timeoutRef = setTimeout(() => this.processCountdown(), 1000); }
  private processCountdown(): void {
    this.counter--; this.onTick.emit(this.counter);
    if (this.counter <= 0) { clearTimeout(this.timeoutRef); this.counter = 0; this.onComplete.emit(); }
    else { this.doCountdown(); }
  }
  pause(): void { clearTimeout(this.timeoutRef); }
  resume(): void { if (this.counter > 0) { this.doCountdown(); } }
}
