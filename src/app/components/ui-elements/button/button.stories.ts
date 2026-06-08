import type { Meta, StoryObj } from '@storybook/angular';
import { fn } from 'storybook/test';

import { ButtonComponent } from './button.component';

const meta: Meta<ButtonComponent> = {
  title: 'Components/UI Elements/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'outlined', 'success'],
      description: 'Visual style of the button',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the button',
    },
    label: {
      control: 'text',
      description: 'Button label text',
    },
    rounded: {
      control: 'boolean',
      description: 'Use fully rounded (pill) shape',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable interaction',
    },
    iconLeft: {
      control: 'boolean',
      description: 'Show chevron icon on the left',
    },
    iconRight: {
      control: 'boolean',
      description: 'Show chevron icon on the right',
    },
    iconOnly: {
      control: 'boolean',
      description: 'Show icon only, no label',
    },
    clicked: { action: 'clicked' },
  },
  args: {
    label: 'Button',
    variant: 'primary',
    size: 'md',
    rounded: false,
    disabled: false,
    iconLeft: false,
    iconRight: false,
    iconOnly: false,
    clicked: fn(),
  },
};

export default meta;
type Story = StoryObj<ButtonComponent>;

// ─── Core variants ────────────────────────────────────────────────

export const Primary: Story = {
  name: 'Primary',
  args: {
    label: 'Shop Now',
    variant: 'primary',
  },
};

export const Outlined: Story = {
  name: 'Outlined',
  args: {
    label: 'Learn More',
    variant: 'outlined',
  },
};

export const Success: Story = {
  name: 'Success',
  args: {
    label: 'Add to Cart',
    variant: 'success',
  },
};

// ─── Sizes ────────────────────────────────────────────────────────

export const Small: Story = {
  name: 'Size / Small',
  args: { label: 'Button', size: 'sm' },
};

export const Medium: Story = {
  name: 'Size / Medium',
  args: { label: 'Button', size: 'md' },
};

export const Large: Story = {
  name: 'Size / Large',
  args: { label: 'Button', size: 'lg' },
};

// ─── Rounded ──────────────────────────────────────────────────────

export const RoundedPrimary: Story = {
  name: 'Rounded / Primary',
  args: { label: 'Get Started', variant: 'primary', rounded: true },
};

export const RoundedOutlined: Story = {
  name: 'Rounded / Outlined',
  args: { label: 'Subscribe', variant: 'outlined', rounded: true },
};

// ─── Icons ────────────────────────────────────────────────────────

export const WithLeftIcon: Story = {
  name: 'Icon / Left',
  args: { label: 'Back', iconLeft: true },
};

export const WithRightIcon: Story = {
  name: 'Icon / Right',
  args: { label: 'Next', iconRight: true },
};

export const IconOnly: Story = {
  name: 'Icon / Only',
  args: { iconOnly: true, label: '' },
};

// ─── States ───────────────────────────────────────────────────────

export const Disabled: Story = {
  name: 'State / Disabled',
  args: { label: 'Unavailable', disabled: true },
};

export const DisabledOutlined: Story = {
  name: 'State / Disabled Outlined',
  args: { label: 'Unavailable', variant: 'outlined', disabled: true },
};

// ─── Playground (all controls enabled) ───────────────────────────

export const Playground: Story = {
  name: 'Playground',
  args: {
    label: 'Button',
    variant: 'primary',
    size: 'md',
    rounded: false,
    disabled: false,
    iconLeft: false,
    iconRight: false,
    iconOnly: false,
  },
};
