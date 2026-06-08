import type { Meta, StoryObj } from '@storybook/angular';
import { InputComponent } from './input.component';

const meta: Meta<InputComponent> = {
  title: 'Components/UI Elements/Input',
  component: InputComponent,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label displayed above the input',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    hint: {
      control: 'text',
      description: 'Helper text shown below the input',
    },
    errorMessage: {
      control: 'text',
      description: 'Validation error message (shown when state is "error")',
    },
    state: {
      control: 'select',
      options: ['default', 'error', 'success'],
      description: 'Visual validation state',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search'],
      description: 'HTML input type',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the input field',
    },
  },
  args: {
    label: '',
    placeholder: 'Enter value',
    state: 'default',
    type: 'text',
    disabled: false,
    errorMessage: '',
    hint: '',
  },
};

export default meta;
type Story = StoryObj<InputComponent>;

// ─── Base states ──────────────────────────────────────────────────

export const Default: Story = {
  name: 'State / Default',
  args: {
    placeholder: 'Enter your name',
  },
};

export const WithLabel: Story = {
  name: 'State / With Label',
  args: {
    label: 'Full Name',
    placeholder: 'Enter your name',
  },
};

export const WithHint: Story = {
  name: 'State / With Hint',
  args: {
    label: 'Email Address',
    placeholder: 'you@example.com',
    hint: 'We will never share your email with anyone.',
    type: 'email',
  },
};

export const ErrorState: Story = {
  name: 'State / Error',
  args: {
    label: 'Email Address',
    placeholder: 'you@example.com',
    state: 'error',
    errorMessage: 'Please enter a valid email address.',
    type: 'email',
  },
};

export const SuccessState: Story = {
  name: 'State / Success',
  args: {
    label: 'Username',
    placeholder: 'Choose a username',
    state: 'success',
    hint: 'Username is available.',
  },
};

export const DisabledState: Story = {
  name: 'State / Disabled',
  args: {
    label: 'Account ID',
    placeholder: 'Auto-generated',
    disabled: true,
  },
};

// ─── Input types ──────────────────────────────────────────────────

export const TypeEmail: Story = {
  name: 'Type / Email',
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    type: 'email',
  },
};

export const TypePassword: Story = {
  name: 'Type / Password',
  args: {
    label: 'Password',
    placeholder: '••••••••',
    type: 'password',
  },
};

export const TypeNumber: Story = {
  name: 'Type / Number',
  args: {
    label: 'Quantity',
    placeholder: '1',
    type: 'number',
  },
};

export const TypeSearch: Story = {
  name: 'Type / Search',
  args: {
    placeholder: 'Search products…',
    type: 'search',
  },
};

// ─── Playground ───────────────────────────────────────────────────

export const Playground: Story = {
  name: 'Playground',
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    state: 'default',
    type: 'text',
    disabled: false,
    hint: 'Helper text',
    errorMessage: 'Error message',
  },
};
