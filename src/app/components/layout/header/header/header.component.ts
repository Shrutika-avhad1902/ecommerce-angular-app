import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  isScrolled = signal(false);
  mobileMenuOpen = signal(false);
  activeDropdown = signal<string | null>(null);

  navItems: NavItem[] = [
    { label: 'Home',    path: '/' },
    { label: 'Shop',    path: '/shop',    children: [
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

