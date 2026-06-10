import type { Meta, StoryObj } from '@storybook/angular';
import { applicationConfig } from '@storybook/angular';
import { provideRouter } from '@angular/router';
import { HeaderComponent } from './header.component';

const meta: Meta<HeaderComponent> = {
  title: 'Components/Layout/Header',
  component: HeaderComponent,
  tags: ['autodocs'],
  decorators: [
    applicationConfig({
      providers: [provideRouter([])],
    }),
  ],
  argTypes: {
    isTransparent: {
      control: 'boolean',
      description:
        'false (default) = sticky white nav with announcement bar. ' +
        'true = transparent overlay over dark hero, white text, transitions to white on scroll ' +
        '(Figma: navbar-style-7 slide 7, navbar-style-2 slide 8).',
    },
    cartItemCount: {
      control: { type: 'number', min: 0, step: 1 },
      description: 'Cart badge count. null = hide badge.',
    },
    favouriteItemCount: {
      control: { type: 'number', min: 0, step: 1 },
      description: 'Wishlist badge count. null = hide badge.',
    },
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<HeaderComponent>;

/* ── Default — sticky white nav + announcement bar (slides 1/2/5/10) ── */
export const Default: Story = {
  args: {
    isTransparent: false,
    cartItemCount: null,
    favouriteItemCount: null,
  },
};

/* ── Transparent — overlays dark hero, white text (slides 7 / 8) ──── */
export const Transparent: Story = {
  name: 'Transparent — overlay on dark hero (slides 7 & 8)',
  parameters: {
    backgrounds: {
      default: 'dark hero',
      values: [{ name: 'dark hero', value: '#252B42' }],
    },
  },
  args: {
    isTransparent: true,
    cartItemCount: null,
    favouriteItemCount: null,
  },
};

/* ── With badge counts ─────────────────────────────────────────────── */
export const WithCounts: Story = {
  name: 'With cart & wishlist counts',
  args: {
    isTransparent: false,
    cartItemCount: 2,
    favouriteItemCount: 1,
  },
};

export const HighCartVolume: Story = {
  name: 'High cart volume',
  args: {
    isTransparent: false,
    cartItemCount: 12,
    favouriteItemCount: 3,
  },
};