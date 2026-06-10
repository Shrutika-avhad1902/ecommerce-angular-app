import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export type FooterVariant = 'four-col' | 'three-col' | 'dark' | 'contact-cta' | 'feature-cards' | 'newsletter';

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLinkItem[];
}

export interface FooterSocialLink {
  label: string;
  href: string;
  icon: 'facebook' | 'instagram' | 'twitter';
}

export interface FooterContactDetail {
  icon: 'phone' | 'map' | 'email';
  text: string;
}

export interface FooterCtaBanner {
  headline: string;
  subline?: string;
  buttonText: string;
  buttonHref?: string;
}

export interface FooterFeatureCard {
  title: string;
  description: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  @Input() variant: FooterVariant = 'four-col';

  // four-col / three-col / dark
  @Input() contactTitle = '';
  @Input() contactLines: string[] = [];
  @Input() socialLinks: FooterSocialLink[] = [];
  @Input() linkGroups: FooterLinkGroup[] = [];
  @Input() legalText = '';

  // contact-cta / feature-cards / newsletter — contact detail items (phone, map, email)
  @Input() contactDetails: FooterContactDetail[] = [];

  // contact-cta / feature-cards — top or bottom CTA banner
  @Input() ctaBanner: FooterCtaBanner | null = null;

  // feature-cards — top feature highlight cards
  @Input() featureCards: FooterFeatureCard[] = [];

  // newsletter — brand name shown in top bar
  @Input() brandName = '';

  // newsletter — helper text below subscribe input
  @Input() subscribeHelperText = '';
}
