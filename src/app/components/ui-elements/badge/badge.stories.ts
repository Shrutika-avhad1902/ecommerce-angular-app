import type { Meta, StoryObj } from '@storybook/angular';
import { BadgeComponent } from './badge.component';

const meta: Meta<BadgeComponent> = {
  title: 'Components/UI Elements/Badge',
  component: BadgeComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'danger', 'warning'],
      description: 'Color variant',
    },
    size: {
      control: 'select',
      options: ['sm', 'md'],
      description: 'Badge size',
    },
    label: {
      control: 'text',
      description: 'Badge text',
    },
    dot: {
      control: 'boolean',
      description: 'Show leading dot indicator',
    },
  },
  args: {
    label: 'New',
    variant: 'primary',
    size: 'md',
    dot: false,
  },
};

export default meta;
type Story = StoryObj<BadgeComponent>;

// ─── Color variants ───────────────────────────────────────────────

export const Primary: Story = {
  name: 'Primary',
  args: { label: 'New', variant: 'primary' },
};

export const Secondary: Story = {
  name: 'Secondary',
  args: { label: 'Default', variant: 'secondary' },
};

export const BadgeSuccess: Story = {
  name: 'Success',
  args: { label: 'In Stock', variant: 'success' },
};

export const Danger: Story = {
  name: 'Danger',
  args: { label: 'Out of Stock', variant: 'danger' },
};

export const Warning: Story = {
  name: 'Warning',
  args: { label: 'Low Stock', variant: 'warning' },
};

// ─── Sizes ────────────────────────────────────────────────────────

export const SizeSmall: Story = {
  name: 'Size / Small',
  args: { label: 'Sale', variant: 'primary', size: 'sm' },
};

export const SizeMedium: Story = {
  name: 'Size / Medium',
  args: { label: 'Sale', variant: 'primary', size: 'md' },
};

// ─── With dot ─────────────────────────────────────────────────────

export const WithDotSuccess: Story = {
  name: 'Dot / Success',
  args: { label: 'Active', variant: 'success', dot: true },
};

export const WithDotDanger: Story = {
  name: 'Dot / Danger',
  args: { label: 'Offline', variant: 'danger', dot: true },
};

// ─── Playground ───────────────────────────────────────────────────

export const Playground: Story = {
  name: 'Playground',
  args: {
    label: 'Badge',
    variant: 'primary',
    size: 'md',
    dot: false,
  },
};
