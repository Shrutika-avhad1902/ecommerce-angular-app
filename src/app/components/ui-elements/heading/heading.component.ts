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
    h1: 'text-[58px] leading-[80px] tracking-[0.2px]',
    h2: 'text-[40px] leading-[50px] tracking-[0.2px]',
    h3: 'text-[24px] leading-8  tracking-[0.1px]',
    h4: 'text-[20px] leading-7  tracking-[0.1px]',
    h5: 'text-[16px] leading-6  tracking-[0.1px]',
    h6: 'text-[14px] leading-5  tracking-[0.2px]',
  };

  get textClasses(): string {
    const upper = this.uppercase ? ' uppercase' : '';
    return `font-montserrat font-bold m-0 ${this.sizeMap[this.level]} ${this.colorMap[this.color]}${upper}`;
  }
}
