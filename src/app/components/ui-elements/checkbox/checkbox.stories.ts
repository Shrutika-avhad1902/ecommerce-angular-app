import type { Meta, StoryObj } from '@storybook/angular';
import { CheckboxComponent } from './checkbox.component';

const meta: Meta<CheckboxComponent> = {
  title: 'Components/UI Elements/Checkbox',
  component: CheckboxComponent,
  tags: ['autodocs'],
  argTypes: {
    variant:  { control: 'select', options: ['checkbox', 'radio', 'switch'], description: 'Control type' },
    label:    { control: 'text' },
    disabled: { control: 'boolean' },
    checked:  { control: 'boolean' },
  },
  args: { variant: 'checkbox', label: 'Option label', disabled: false, checked: false },
};
export default meta;
type Story = StoryObj<CheckboxComponent>;

// ── Checkbox ───────────────────────────────────────────────────────
export const CheckboxUnchecked: Story = { name: 'Checkbox / Unchecked', args: { variant: 'checkbox', label: 'Agree to terms', checked: false } };
export const CheckboxChecked:   Story = { name: 'Checkbox / Checked',   args: { variant: 'checkbox', label: 'Agree to terms', checked: true  } };
export const CheckboxDisabled:  Story = { name: 'Checkbox / Disabled',  args: { variant: 'checkbox', label: 'Agree to terms', disabled: true  } };
export const CheckboxDisabledChecked: Story = { name: 'Checkbox / Disabled Checked', args: { variant: 'checkbox', label: 'Agree to terms', checked: true, disabled: true } };

// ── Radio ──────────────────────────────────────────────────────────
export const RadioUnchecked: Story = { name: 'Radio / Unchecked', args: { variant: 'radio', label: 'Option A', checked: false } };
export const RadioChecked:   Story = { name: 'Radio / Checked',   args: { variant: 'radio', label: 'Option A', checked: true  } };
export const RadioDisabled:  Story = { name: 'Radio / Disabled',  args: { variant: 'radio', label: 'Option A', disabled: true  } };

// ── Switch ─────────────────────────────────────────────────────────
export const SwitchOff:      Story = { name: 'Switch / Off',      args: { variant: 'switch', label: 'Enable notifications', checked: false } };
export const SwitchOn:       Story = { name: 'Switch / On',       args: { variant: 'switch', label: 'Enable notifications', checked: true  } };
export const SwitchDisabled: Story = { name: 'Switch / Disabled', args: { variant: 'switch', label: 'Enable notifications', disabled: true  } };

// ── Playground ─────────────────────────────────────────────────────
export const Playground: Story = { name: 'Playground', args: {} };