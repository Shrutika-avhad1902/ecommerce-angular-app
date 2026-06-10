import { Component, HostListener, Input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  @Input() cartItemCount: number | null = null;
  @Input() favouriteItemCount: number | null = null;
  @Input() isTransparent = false;
  @Input() mobileNavDark = false;
  @Input() showMemberCta = false;

  isScrolled = signal(false);
  mobileMenuOpen = signal(false);
  activeDropdown = signal<string | null>(null);

  readonly navItems: NavItem[] = [
    { label: 'Home',    path: '/' },
    { label: 'Shop',    path: '/shop', children: [
      { label: 'All Products', path: '/shop' },
      { label: 'New Arrivals', path: '/shop/new' },
      { label: 'Sale',         path: '/shop/sale' },
    ]},
    { label: 'About',   path: '/about' },
    { label: 'Blog',    path: '/blog' },
    { label: 'Contact', path: '/contact' },
    { label: 'Pages',   path: '/pages' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 10);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(v => !v);
  }

  toggleDropdown(label: string): void {
    this.activeDropdown.update(v => (v === label ? null : label));
  }

  closeDropdown(): void {
    this.activeDropdown.set(null);
  }
}