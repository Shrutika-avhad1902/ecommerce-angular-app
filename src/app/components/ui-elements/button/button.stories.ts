import type { Meta, StoryObj } from '@storybook/angular';
import { fn } from 'storybook/test';
import { ButtonComponent } from './button.component';

const meta: Meta<ButtonComponent> = {
  title: 'Components/UI Elements/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    variant:   { control: 'select', options: ['primary', 'outlined', 'success'] },
    size:      { control: 'select', options: ['sm', 'md', 'lg'] },
    label:     { control: 'text' },
    rounded:   { control: 'boolean' },
    disabled:  { control: 'boolean' },
    iconLeft:  { control: 'boolean' },
    iconRight: { control: 'boolean' },
    iconOnly:  { control: 'boolean' },
    dropdown:  { control: 'boolean', description: 'Append a chevron-down arrow after the label' },
    play:      { control: 'boolean', description: 'Replace left icon with a play triangle' },
    clicked:   { action: 'clicked' },
  },
  args: {
    label: 'Button', variant: 'primary', size: 'md',
    rounded: false, disabled: false,
    iconLeft: false, iconRight: false, iconOnly: false,
    dropdown: false, play: false,
    clicked: fn(),
  },
};
export default meta;
type Story = StoryObj<ButtonComponent>;

// ── Core variants ──────────────────────────────────────────────────
export const Primary: Story   = { name: 'Primary',   args: { label: 'Shop Now',   variant: 'primary' } };
export const Outlined: Story  = { name: 'Outlined',  args: { label: 'Learn More', variant: 'outlined' } };
export const Success: Story   = { name: 'Success',   args: { label: 'Add to Cart', variant: 'success' } };

// ── Sizes ──────────────────────────────────────────────────────────
export const Small:  Story = { name: 'Size / Small',  args: { label: 'Button', size: 'sm' } };
export const Medium: Story = { name: 'Size / Medium', args: { label: 'Button', size: 'md' } };
export const Large:  Story = { name: 'Size / Large',  args: { label: 'Button', size: 'lg' } };

// ── Rounded (pill) ─────────────────────────────────────────────────
export const RoundedPrimary:  Story = { name: 'Rounded / Primary',  args: { label: 'Get Started', variant: 'primary',  rounded: true } };
export const RoundedOutlined: Story = { name: 'Rounded / Outlined', args: { label: 'Subscribe',   variant: 'outlined', rounded: true } };

// ── Icons ──────────────────────────────────────────────────────────
export const WithLeftIcon:  Story = { name: 'Icon / Left',  args: { label: 'Back', iconLeft: true } };
export const WithRightIcon: Story = { name: 'Icon / Right', args: { label: 'Next', iconRight: true } };
export const IconOnly:      Story = { name: 'Icon / Only',  args: { iconOnly: true, label: '' } };

// ── Dropdown ───────────────────────────────────────────────────────
export const DropdownSolid:    Story = { name: 'Dropdown / Solid',    args: { label: 'Filter',   dropdown: true } };
export const DropdownOutlined: Story = { name: 'Dropdown / Outlined', args: { label: 'Sort by',  dropdown: true, variant: 'outlined' } };
export const DropdownRounded:  Story = { name: 'Dropdown / Rounded',  args: { label: 'Category', dropdown: true, rounded: true } };

// ── Play ───────────────────────────────────────────────────────────
export const PlaySolid:      Story = { name: 'Play / Solid',    args: { label: 'Play', play: true } };
export const PlayIconOnly:   Story = { name: 'Play / Icon Only', args: { label: '',    play: true } };
export const PlayOutlined:   Story = { name: 'Play / Outlined', args: { label: 'Watch', play: true, variant: 'outlined' } };
export const PlayRounded:    Story = { name: 'Play / Rounded',  args: { label: '',    play: true, rounded: true } };

// ── States ─────────────────────────────────────────────────────────
export const Disabled:         Story = { name: 'State / Disabled',          args: { label: 'Unavailable', disabled: true } };
export const DisabledOutlined: Story = { name: 'State / Disabled Outlined', args: { label: 'Unavailable', variant: 'outlined', disabled: true } };

// ── Playground ─────────────────────────────────────────────────────
export const Playground: Story = { name: 'Playground', args: {} };