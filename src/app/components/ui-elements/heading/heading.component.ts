import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type HeadingColor = 'default' | 'muted' | 'primary' | 'white';

@Component({
  selector: 'app-heading',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './heading.component.html',
  styleUrl: './heading.component.scss',
})
export class HeadingComponent {
  @Input() level: HeadingLevel = 'h2';
  @Input() text: string = 'Heading Text';
  @Input() color: HeadingColor = 'default';
  @Input() uppercase: boolean = false;

  private readonly colorMap: Record<HeadingColor, string> = {
    default: 'text-title',
    muted:   'text-muted',
    primary: 'text-primary',
    white:   'text-white',
  };

  private readonly sizeMap: Record<HeadingLevel, string> = {
    h1: 'text-display',                  // 58px / 80px
    h2: 'text-heading-xl',               // 40px / 50px
    h3: 'text-heading-lg',               // 24px / 32px
    h4: 'text-heading-md leading-7',     // 20px — leading override (token is 30px, design is 28px)
    h5: 'text-heading-sm',               // 16px / 24px
    h6: 'text-heading-xs leading-5',     // 14px — leading override (token is 24px, design is 20px)
  };

  get textClasses(): string {
    const upper = this.uppercase ? ' uppercase' : '';
    return `font-montserrat font-bold m-0 ${this.sizeMap[this.level]} ${this.colorMap[this.color]}${upper}`;
  }
}
