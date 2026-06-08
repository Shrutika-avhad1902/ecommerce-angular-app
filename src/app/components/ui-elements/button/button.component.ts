import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant = 'primary' | 'outlined' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent {
  @Input() label = 'Button';
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() rounded = false;
  @Input() disabled = false;
  @Input() iconLeft = false;
  @Input() iconRight = false;
  @Input() iconOnly = false;

  @Output() clicked = new EventEmitter<void>();

  onClick(): void {
    if (!this.disabled) {
      this.clicked.emit();
    }
  }

  get iconSize(): number {
    const map: Record<ButtonSize, number> = { sm: 16, md: 18, lg: 20 };
    return map[this.size];
  }

  get buttonClasses(): Record<string, boolean> {
    return {
      // Size — text buttons
      'px-5 py-2.5 text-sm leading-btn-sm': this.size === 'sm' && !this.iconOnly,
      'px-6 py-3 text-base leading-btn-md': this.size === 'md' && !this.iconOnly,
      'px-7 py-4 text-lg leading-btn-lg':   this.size === 'lg' && !this.iconOnly,
      // Size — icon-only (square)
      'p-2.5 text-sm':  this.size === 'sm' && this.iconOnly,
      'p-3 text-base':  this.size === 'md' && this.iconOnly,
      'p-4 text-lg':    this.size === 'lg' && this.iconOnly,
      // Shape
      'rounded-[5px]': !this.rounded,
      'rounded-full': this.rounded,
      // Variant: primary
      'bg-primary border-primary text-white hover:bg-primary-dark hover:border-primary-dark active:bg-primary-darker active:border-primary-darker':
        this.variant === 'primary',
      // Variant: outlined
      'bg-transparent border-primary text-primary hover:bg-primary hover:text-white':
        this.variant === 'outlined',
      // Variant: success (green — used on hero CTAs)
      'bg-success border-success text-white hover:opacity-90 active:opacity-80':
        this.variant === 'success',
      // Disabled
      'opacity-50 cursor-not-allowed pointer-events-none': this.disabled,
      'cursor-pointer': !this.disabled,
    };
  }
}
