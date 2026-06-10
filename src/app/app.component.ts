import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroComponent, HeroSlide } from './components/hero/hero/hero.component';
import { FooterComponent } from './components/layout/footer/footer.component';
import { HeaderComponent } from './components/layout/header/header/header.component';
import {
  FOOTER_CONTACT_LINES,
  FOOTER_CONTACT_TITLE,
  FOOTER_LEGAL_TEXT,
  FOOTER_LINK_GROUPS,
  FOOTER_SOCIAL_LINKS,
} from './components/layout/footer/footer.data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeroComponent, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  headerTransparent = signal(false);
  mobileNavDark     = signal(false);
  showMemberCta     = signal(false);

  onSlideChange(slide: HeroSlide): void {
    this.headerTransparent.set(slide.id === 7 || slide.id === 8);
    this.mobileNavDark.set(slide.id === 7);
    this.showMemberCta.set(slide.id === 8);
  }

  readonly footerContactTitle = FOOTER_CONTACT_TITLE;
  readonly footerContactLines = FOOTER_CONTACT_LINES;
  readonly footerSocialLinks  = FOOTER_SOCIAL_LINKS;
  readonly footerLinkGroups   = FOOTER_LINK_GROUPS;
  readonly footerLegalText    = FOOTER_LEGAL_TEXT;
}