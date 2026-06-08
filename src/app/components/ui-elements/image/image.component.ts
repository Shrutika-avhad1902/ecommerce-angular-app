import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ImageFit    = 'cover' | 'contain';
export type ImageRatio  = 'square' | 'landscape' | 'portrait' | 'auto';
export type ImageRadius = 'none' | 'sm' | 'md' | 'full';

// 1×1 neutral grey placeholder (no external request needed)
const PLACEHOLDER =
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E` +
  `%3Crect width='400' height='300' fill='%23e6e6e6'/%3E` +
  `%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' ` +
  `font-family='sans-serif' font-size='18' fill='%23737373'%3ENo image%3C/text%3E%3C/svg%3E`;

@Component({
  selector: 'app-image',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './image.component.html',
  styleUrl: './image.component.scss',
})
export class ImageComponent {
  @Input() src: string = '';
  @Input() alt: string = '';
  @Input() fit: ImageFit = 'cover';
  @Input() ratio: ImageRatio = 'landscape';
  @Input() radius: ImageRadius = 'none';
  @Input() caption: string = '';
  @Input() loading: 'eager' | 'lazy' = 'lazy';

  get displaySrc(): string {
    return this.src || PLACEHOLDER;
  }

  get containerClasses(): string {
    const radiusMap: Record<ImageRadius, string> = {
      none: '',
      sm:   'rounded-[5px]',
      md:   'rounded-[10px]',
      full: 'rounded-full',
    };
    const ratioMap: Record<ImageRatio, string> = {
      square:    'aspect-square',
      landscape: 'aspect-video',
      portrait:  'aspect-[3/4]',
      auto:      '',
    };
    return `relative overflow-hidden ${radiusMap[this.radius]} ${ratioMap[this.ratio]}`.trim();
  }

  get fitClass(): string {
    return this.fit === 'cover'
      ? 'absolute inset-0 w-full h-full object-cover'
      : 'absolute inset-0 w-full h-full object-contain';
  }
}
