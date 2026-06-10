import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant = 'primary' | 'outlined' | 'success';
export type ButtonSize    = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent {
  @Input() label    = 'Button';
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize       = 'md';
  @Input() rounded  = false;
  @Input() disabled = false;
  @Input() iconLeft  = false;
  @Input() iconRight = false;
  @Input() iconOnly  = false;
  @Input() dropdown  = false;
  @Input() play      = false;

  @Output() clicked = new EventEmitter<void>();

  onClick(): void {
    if (!this.disabled) this.clicked.emit();
  }

  get iconSize(): number {
    const map: Record<ButtonSize, number> = { sm: 16, md: 18, lg: 20 };
    return map[this.size];
  }

  /** Square-icon layout: no text, just a centred icon */
  get isSquareIcon(): boolean {
    return this.iconOnly || (this.play && !this.label);
  }

  get buttonClasses(): Record<string, boolean> {
    return {
      // Text-button padding per size
      'px-5 py-2.5 text-sm leading-btn-sm': this.size === 'sm' && !this.isSquareIcon,
      'px-6 py-3 text-base leading-btn-md':  this.size === 'md' && !this.isSquareIcon,
      'px-7 py-4 text-lg leading-btn-lg':    this.size === 'lg' && !this.isSquareIcon,
      // Square-icon padding per size
      'p-2.5 text-sm':  this.size === 'sm' && this.isSquareIcon,
      'p-3   text-base': this.size === 'md' && this.isSquareIcon,
      'p-4   text-lg':   this.size === 'lg' && this.isSquareIcon,
      // Shape
      'rounded-[5px]': !this.rounded,
      'rounded-full':   this.rounded,
      // Primary (solid blue)
      'bg-primary border-primary text-white hover:bg-primary-dark hover:border-primary-dark active:bg-primary-darker active:border-primary-darker':
        this.variant === 'primary',
      // Outlined
      'bg-transparent border-primary text-primary hover:bg-primary hover:text-white':
        this.variant === 'outlined',
      // Success (green)
      'bg-success border-success text-white hover:opacity-90 active:opacity-80':
        this.variant === 'success',
      // States
      'opacity-50 cursor-not-allowed pointer-events-none': this.disabled,
      'cursor-pointer': !this.disabled,
    };
  }
}