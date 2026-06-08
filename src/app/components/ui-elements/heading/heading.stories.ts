import type { Meta, StoryObj } from '@storybook/angular';
import { HeadingComponent } from './heading.component';

const meta: Meta<HeadingComponent> = {
  title: 'Components/UI Elements/Heading',
  component: HeadingComponent,
  tags: ['autodocs'],
  argTypes: {
    level: {
      control: 'select',
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      description: 'HTML heading tag level',
    },
    color: {
      control: 'select',
      options: ['default', 'muted', 'primary', 'white'],
      description: 'Text color token',
    },
    text: {
      control: 'text',
      description: 'Heading content',
    },
    uppercase: {
      control: 'boolean',
      description: 'Uppercase transform',
    },
  },
  args: {
    text: 'The quick brown fox',
    level: 'h2',
    color: 'default',
    uppercase: false,
  },
};

export default meta;
type Story = StoryObj<HeadingComponent>;

// ─── All heading levels ───────────────────────────────────────────

export const H1: Story = {
  name: 'Level / H1 — 58px',
  args: { level: 'h1', text: 'H1 Display Heading' },
};

export const H2: Story = {
  name: 'Level / H2 — 40px',
  args: { level: 'h2', text: 'H2 Section Heading' },
};

export const H3: Story = {
  name: 'Level / H3 — 24px',
  args: { level: 'h3', text: 'H3 Card Title' },
};

export const H4: Story = {
  name: 'Level / H4 — 20px',
  args: { level: 'h4', text: 'H4 Sub-section Title' },
};

export const H5: Story = {
  name: 'Level / H5 — 16px',
  args: { level: 'h5', text: 'H5 Label Heading' },
};

export const H6: Story = {
  name: 'Level / H6 — 14px',
  args: { level: 'h6', text: 'H6 Caption Heading' },
};

// ─── Color variants ───────────────────────────────────────────────

export const ColorDefault: Story = {
  name: 'Color / Default (Title)',
  args: { level: 'h2', text: 'Default — #252B42', color: 'default' },
};

export const ColorMuted: Story = {
  name: 'Color / Muted',
  args: { level: 'h2', text: 'Muted — #737373', color: 'muted' },
};

export const ColorPrimary: Story = {
  name: 'Color / Primary Blue',
  args: { level: 'h2', text: 'Primary — #23A6F0', color: 'primary' },
};

export const ColorWhite: Story = {
  name: 'Color / White (dark bg)',
  args: { level: 'h2', text: 'White on dark', color: 'white' },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

// ─── Uppercase ────────────────────────────────────────────────────

export const UppercaseH1: Story = {
  name: 'Uppercase / H1',
  args: { level: 'h1', text: 'Summer Collection', uppercase: true },
};

// ─── Playground ───────────────────────────────────────────────────

export const Playground: Story = {
  name: 'Playground',
  args: {
    level: 'h2',
    text: 'The quick brown fox',
    color: 'default',
    uppercase: false,
  },
};
