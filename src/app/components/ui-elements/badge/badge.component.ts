import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'warning';
export type BadgeSize = 'sm' | 'md';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss',
})
export class BadgeComponent {
  @Input() label: string = 'New';
  @Input() variant: BadgeVariant = 'primary';
  @Input() size: BadgeSize = 'md';
  @Input() dot: boolean = false;

  get badgeClasses(): Record<string, boolean> {
    return {
      'px-2 py-0.5 text-xs': this.size === 'sm',
      'px-3 py-1 text-sm':   this.size === 'md',
      'bg-primary text-white':                           this.variant === 'primary',
      'bg-surface text-title border border-border-card':  this.variant === 'secondary',
      'bg-success text-white':                           this.variant === 'success',
      'bg-danger text-white':                            this.variant === 'danger',
      'bg-warning text-white':                           this.variant === 'warning',
    };
  }
}
