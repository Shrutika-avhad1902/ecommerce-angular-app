import { Component, Input, OnInit, OnDestroy, Output, EventEmitter, signal } from '@angular/core';
import { NgClass } from '@angular/common';

// Figma design: desktop-shop-header-1 / node 3017:10587 & 3017:10770
// Design tokens: Montserrat Bold, #FAFAFA text, #2DC071 CTA, h1 58px/80px
export interface CategoryCard {
  imageUrl: string;
  imageAlt: string;
  itemCount: string;
  title: string;
}

export interface FeatureCard {
  iconUrl: string;
  title: string;
  description: string;
}

export interface HeroSlide {
  id: number;
  eyebrow?: string;
  headline: string;
  description: string;
  ctaLabel: string;
  imageAlt: string;
  // Slide type 1 — full-cover background image (slide 1 & 3)
  imageUrl?: string;
  // true = centered content + dark overlay (slide 3); false/undefined = left-aligned (slide 1)
  centered?: boolean;
  // Slide type 2 — gradient card with explicit model image (slide 2)
  bgGradient?: string;
  modelImageUrl?: string;
  // Slide type 3 — category cards grid (slide 5)
  categoryCards?: CategoryCard[];
  // Slide type 4 — white bg, two flanking model images, centered dark text, outlined CTA
  leftModelUrl?: string;
  rightModelUrl?: string;
  ctaOutlined?: boolean;
  // Slide type 5 — blue linear gradient bg, left text, right product image, pill CTA
  productImageUrl?: string;
  // Feature cards displayed below hero content (slide 8)
  featureCards?: FeatureCard[];
  // Slide type 6 — split-screen: left half bg photo with text overlay, right half model photo
  splitLeftUrl?: string;
  splitRightUrl?: string;
  // Slide type 7 — full-cover image, left-aligned, smaller typography
  smallText?: boolean;
  // Theme controls text colours
  theme: 'light' | 'dark'; // light = white text, dark = title/muted text
  ctaVariant: 'success' | 'primary'; // green | blue
}

export const DEFAULT_SLIDES: HeroSlide[] = [
  {
    // Figma node 3017:10713 — carousel slide 1 (dark photo, white text, green CTA)
    id: 1,
    eyebrow: 'SUMMER 2026',
    headline: 'NEW COLLECTION',
    description: 'We know how large objects will act,\nbut things on a small scale.',
    ctaLabel: 'SHOP NOW',
    imageUrl: '/images/hero/slide-1-bg.jpg',
    imageAlt: 'New Collection — Summer 2026',
    theme: 'light',
    ctaVariant: 'success',
  },
  {
    // Figma node 3017:10770 — slide 2 (mint gradient card, dark text, blue CTA)
    id: 2,
    eyebrow: 'SUMMER 2026',
    headline: 'NEW COLLECTION',
    description: 'We know how large objects will act,\nbut things on a small scale.',
    ctaLabel: 'SHOP NOW',
    imageAlt: 'New Collection — Summer 2026',
    bgGradient: 'from-[#96e9fb] to-[#abecd6]',
    modelImageUrl: '/images/hero/slide-2-model.png',
    theme: 'dark',
    ctaVariant: 'primary',
  },
  {
    // Figma node 3017:10947 — slide 3 (food photo, dark overlay, centered white text, blue CTA)
    id: 3,
    headline: 'GROSERIES DELIVERY',
    description: 'We know how large objects will act, but things on a\nsmall scale just do not act that way.',
    ctaLabel: 'Start Now',
    imageUrl: '/images/hero/slide-3-bg.jpg',
    imageAlt: 'Groceries Delivery',
    theme: 'light',
    ctaVariant: 'primary',
    centered: true,
  },
  {
    // Figma node 3017:11101 — slide 4 (woman headphones photo, dark overlay, centered white text, blue CTA)
    id: 4,
    headline: 'BLACK FRIDAY',
    description: 'We know how large objects will act, but things on a\nsmall scale just do not act that way.',
    ctaLabel: 'Start Now',
    imageUrl: '/images/hero/slide-4-bg.jpg',
    imageAlt: 'Black Friday — Woman with headphones',
    theme: 'light',
    ctaVariant: 'primary',
    centered: true,
  },
  {
    // Figma node 3017:11275 — slide 5 (furniture category cards grid)
    id: 5,
    headline: '',
    description: '',
    ctaLabel: '',
    imageAlt: 'Shop Category Cards',
    theme: 'dark',
    ctaVariant: 'primary',
    categoryCards: [
      {
        imageUrl: '/images/hero/slide-5-card-1.jpg',
        imageAlt: 'Furniture — Plates',
        itemCount: '5 Items',
        title: 'FURNITURE',
      },
      {
        imageUrl: '/images/hero/slide-5-card-2.png',
        imageAlt: 'Furniture — Succulent',
        itemCount: '5 Items',
        title: 'FURNITURE',
      },
      {
        imageUrl: '/images/hero/slide-5-card-3.jpg',
        imageAlt: 'Furniture — Lamp',
        itemCount: '5 Items',
        title: 'FURNITURE',
      },
      {
        imageUrl: '/images/hero/slide-5-card-4.jpg',
        imageAlt: 'Furniture — Vases',
        itemCount: '5 Items',
        title: 'FURNITURE',
      },
    ],
  },
  {
    // Figma node 3017:11466 — slide 6 (white bg, flanking models, centered text, outlined CTA)
    id: 6,
    eyebrow: 'SUMMER 2020',
    headline: 'Multicoloured\nTie-dye Sweater',
    description: 'We know how large objects will act,',
    ctaLabel: 'SHOP NOW',
    imageAlt: 'Multicoloured Tie-dye Sweater',
    theme: 'dark',
    ctaVariant: 'primary',
    leftModelUrl: '/images/hero/slide-6-model-left.png',
    rightModelUrl: '/images/hero/slide-6-model-right.png',
    ctaOutlined: true,
  },
  {
    // Figma node 3017:11603 — slide 7 (grey-blue photo, rgba(0,0,0,0.25) overlay, left-aligned small text, blue CTA)
    id: 7,
    eyebrow: 'SUMMER 2020',
    headline: "IT'S A SPECIAL GIFT",
    description: 'We know how large objects will act, but things on a small scale',
    ctaLabel: 'SHOP NOW',
    imageUrl: '/images/hero/slide-7-bg.png',
    imageAlt: "It's a Special Gift — Summer 2020",
    theme: 'light',
    ctaVariant: 'primary',
    smallText: true,
  },
  {
    // Figma node 3017:11763 — slide 8 (blue gradient bg, right product image, pill CTA)
    id: 8,
    eyebrow: 'SUMMER 2020',
    headline: '-30% Discount',
    description: 'We know how large objects will act,\nbut things on a small scale.',
    ctaLabel: 'Read More',
    imageAlt: '-30% Discount — Summer 2020',
    theme: 'light',
    ctaVariant: 'primary',
    productImageUrl: '/images/hero/slide-8-product.png',
    featureCards: [
      {
        iconUrl: '/images/hero/slide-8-feature-icon.svg',
        title: 'Job Security',
        description: 'the quick fox jumps over the lazy dog',
      },
      {
        iconUrl: '/images/hero/slide-8-feature-icon.svg',
        title: 'Job Security',
        description: 'the quick fox jumps over the lazy dog',
      },
      {
        iconUrl: '/images/hero/slide-8-feature-icon.svg',
        title: 'Job Security',
        description: 'the quick fox jumps over the lazy dog',
      },
    ],
  },
  {
    // Figma node 3017:13033 — slide 9 (split-screen: left leaves bg + text overlay, right denim model)
    id: 9,
    eyebrow: 'SUMMER 2020',
    headline: 'Multicoloured\nTie-dye Sweater',
    description: 'We know how large objects will act,',
    ctaLabel: 'SHOP NOW',
    imageAlt: 'Multicoloured Tie-dye Sweater',
    theme: 'light',
    ctaVariant: 'primary',
    splitLeftUrl: '/images/hero/slide-9-left-bg.png',
    splitRightUrl: '/images/hero/slide-9-right-model.png',
  },
  {
    // Figma node 3017:13507 — slide 10 (full-cover photo bg, left text, right scene image, pill CTA)
    id: 10,
    eyebrow: 'SUMMER 2020',
    headline: '-30% Discount',
    description: 'We know how large objects will act,\nbut things on a small scale.',
    ctaLabel: 'Read More',
    imageAlt: '-30% Discount — Summer 2020',
    theme: 'light',
    ctaVariant: 'primary',
    imageUrl: '/images/hero/slide-10-bg.jpg',
    productImageUrl: '/images/hero/slide-10-product.png',
  }
];

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [NgClass],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements OnInit, OnDestroy {
  @Input() slides: HeroSlide[] = DEFAULT_SLIDES;
  @Input() autoPlayInterval = 20000000;
  /** Controls the loading attribute on all off-screen slide images.
   *  Slide 0 is always 'eager' (LCP element). Defaults to 'lazy'. */
  @Input() imageLoading: 'eager' | 'lazy' = 'lazy';
  @Output() ctaClicked = new EventEmitter<HeroSlide>();

  activeIndex = signal(0);
  isPaused = signal(false);

  private timer: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  goTo(index: number): void {
    this.activeIndex.set((index + this.slides.length) % this.slides.length);
  }

  prev(): void {
    this.goTo(this.activeIndex() - 1);
    this.restartAutoPlay();
  }

  next(): void {
    this.goTo(this.activeIndex() + 1);
    this.restartAutoPlay();
  }

  pause(): void {
    this.isPaused.set(true);
    this.stopAutoPlay();
  }

  resume(): void {
    this.isPaused.set(false);
    this.startAutoPlay();
  }

  onCtaClick(slide: HeroSlide): void {
    this.ctaClicked.emit(slide);
  }

  private startAutoPlay(): void {
    if (this.autoPlayInterval <= 0) return;
    this.timer = setInterval(() => {
      this.activeIndex.set((this.activeIndex() + 1) % this.slides.length);
    }, this.autoPlayInterval);
  }

  private stopAutoPlay(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private restartAutoPlay(): void {
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}

