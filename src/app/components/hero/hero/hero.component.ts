import { Component, Input, OnInit, OnDestroy, Output, EventEmitter, signal } from '@angular/core';
import { NgClass } from '@angular/common';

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
  imageUrl?: string;
  centered?: boolean;       // true = centered layout with dark overlay
  bgGradient?: string;      // gradient card layout
  modelImageUrl?: string;
  categoryCards?: CategoryCard[];
  leftModelUrl?: string;
  rightModelUrl?: string;
  ctaOutlined?: boolean;
  productImageUrl?: string;
  featureCards?: FeatureCard[];
  splitLeftUrl?: string;
  splitRightUrl?: string;
  smallText?: boolean;      // smaller typography, left-aligned
  theme: 'light' | 'dark'; // light = white text, dark = dark text
  ctaVariant: 'success' | 'primary';
}

export const DEFAULT_SLIDES: HeroSlide[] = [
  {
    id: 1,
    eyebrow: 'SUMMER 2020',
    headline: 'NEW COLLECTION',
    description: 'We know how large objects will act,\nbut things on a small scale.',
    ctaLabel: 'SHOP NOW',
    imageUrl: '/images/hero/slide-1-bg.jpg',
    imageAlt: 'New Collection - Summer 2020',
    theme: 'light',
    ctaVariant: 'success',
  },
  {
    id: 2,
    eyebrow: 'SUMMER 2020',
    headline: 'NEW COLLECTION',
    description: 'We know how large objects will act,but things on a small scale.',
    ctaLabel: 'SHOP NOW',
    imageAlt: 'New Collection - Summer 2020',
    bgGradient: 'from-slide-mint-from to-slide-mint-to',
    modelImageUrl: '/images/hero/slide-2-model.png',
    theme: 'dark',
    ctaVariant: 'primary',
  },
  {
    id: 3,
    headline: 'GROSERIES DELIVERY',
    description: 'We know how large objects will act, but things on a small scale do not act that way.',
    ctaLabel: 'Start Now',
    imageUrl: '/images/hero/slide-3-bg.jpg',
    imageAlt: 'Groceries Delivery',
    theme: 'light',
    ctaVariant: 'primary',
    centered: true,
  },
  {
    id: 4,
    headline: 'BLACK FRIDAY',
    description: 'We know how large objects will act, but things on a small scale just do not act that way.',
    ctaLabel: 'Start Now',
    imageUrl: '/images/hero/slide-4-bg.jpg',
    imageAlt: 'Black Friday - Woman with headphones',
    theme: 'light',
    ctaVariant: 'primary',
    centered: true,
  },
  {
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
        imageAlt: 'Furniture - Plates',
        itemCount: '5 Items',
        title: 'FURNITURE',
      },
      {
        imageUrl: '/images/hero/slide-5-card-2.png',
        imageAlt: 'Furniture - Succulent',
        itemCount: '5 Items',
        title: 'FURNITURE',
      },
      {
        imageUrl: '/images/hero/slide-5-card-3.jpg',
        imageAlt: 'Furniture - Lamp',
        itemCount: '5 Items',
        title: 'FURNITURE',
      },
      {
        imageUrl: '/images/hero/slide-5-card-4.jpg',
        imageAlt: 'Furniture - Vases',
        itemCount: '5 Items',
        title: 'FURNITURE',
      },
    ],
  },
  {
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
    id: 7,
    eyebrow: 'SUMMER 2020',
    headline: "IT'S A SPECIAL GIFT",
    description: 'We know how large objects will act, but things on a small scale',
    ctaLabel: 'SHOP NOW',
    imageUrl: '/images/hero/slide-7-bg.png',
    imageAlt: "It's a Special Gift - Summer 2020",
    theme: 'light',
    ctaVariant: 'primary',
    smallText: true,
  },
  {
    id: 8,
    eyebrow: 'SUMMER 2020',
    headline: '-30% Discount',
    description: 'We know how large objects will act,\nbut things on a small scale.',
    ctaLabel: 'Read More',
    imageAlt: '-30% Discount - Summer 2020',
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
    id: 10,
    eyebrow: 'SUMMER 2020',
    headline: '-30% Discount',
    description: 'We know how large objects will act,\nbut things on a small scale.',
    ctaLabel: 'Read More',
    imageAlt: '-30% Discount - Summer 2020',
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
  @Input() autoPlayInterval = 90000;
  /** When 0 (transparent-header slides), compensates arrow position for the missing spacer. */
  @Input() stickyHeaderHeight: number = 98;
  /** Controls the loading attribute on all off-screen slide images.
   *  Slide 0 is always eager (LCP element). Defaults to lazy. */
  @Input() imageLoading: 'eager' | 'lazy' = 'lazy';
  /** If true and imageLoading is eager, preload all slide images on init. */
  @Input() eagerLoadAllSlides = false;
  @Output() ctaClicked = new EventEmitter<HeroSlide>();
  /** Emits the newly active slide whenever the carousel navigates. */
  @Output() slideChange = new EventEmitter<HeroSlide>();

  activeIndex = signal(0);
  isPaused = signal(false);

  // Preloads current + next slide to avoid visible pop-in on transition.
  private preloadedSlideIndices = new Set<number>();
  private timer: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.initializePreloadedSlides();
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  goTo(index: number): void {
    if (!this.slides.length) return;
    const normalized = this.normalizeIndex(index);
    this.activeIndex.set(normalized);
    this.preloadCurrentAndNextSlide(normalized);
    this.slideChange.emit(this.slides[normalized]);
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

  getPreloadedImageSrc(slideIndex: number, url?: string): string | null {
    if (!url) return null;
    const normalized = this.normalizeIndex(slideIndex);
    return this.preloadedSlideIndices.has(normalized) ? url : null;
  }

  private startAutoPlay(): void {
    if (this.autoPlayInterval <= 0) return;
    this.timer = setInterval(() => {
      this.goTo(this.activeIndex() + 1);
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

  private normalizeIndex(index: number): number {
    const length = this.slides.length;
    if (!length) return 0;
    return (index + length) % length;
  }

  private preloadCurrentAndNextSlide(index: number): void {
    if (!this.slides.length) return;
    const current = this.normalizeIndex(index);
    const next = this.normalizeIndex(index + 1);
    this.preloadedSlideIndices.add(current);
    this.preloadedSlideIndices.add(next);
  }

  private initializePreloadedSlides(): void {
    this.preloadedSlideIndices.clear();
    if (!this.slides.length) return;

    if (this.eagerLoadAllSlides && this.imageLoading === 'eager') {
      for (let i = 0; i < this.slides.length; i += 1) {
        this.preloadedSlideIndices.add(i);
      }
      return;
    }

    this.preloadCurrentAndNextSlide(this.activeIndex());
  }
}