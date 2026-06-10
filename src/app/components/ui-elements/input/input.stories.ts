import type { Meta, StoryObj } from '@storybook/angular';
import { InputComponent } from './input.component';

const meta: Meta<InputComponent> = {
  title: 'Components/UI Elements/Input',
  component: InputComponent,
  tags: ['autodocs'],
  argTypes: {
    label:        { control: 'text' },
    placeholder:  { control: 'text' },
    hint:         { control: 'text' },
    errorMessage: { control: 'text' },
    state:        { control: 'select', options: ['default', 'error', 'success'] },
    type:         { control: 'select', options: ['text', 'email', 'password', 'number', 'search'] },
    formType:     { control: 'select', options: ['input', 'select', 'textarea', 'file'], description: 'HTML element type' },
    inputSize:    { control: 'select', options: ['default', 'lg'], description: 'Field height — default 50px, lg 80px' },
    disabled:     { control: 'boolean' },
    rows:         { control: 'number', description: 'Textarea row count' },
  },
  args: {
    label: '', placeholder: 'Enter value',
    state: 'default', type: 'text', formType: 'input', inputSize: 'default',
    disabled: false, errorMessage: '', hint: '', rows: 4,
  },
};
export default meta;
type Story = StoryObj<InputComponent>;

// ── Base states ────────────────────────────────────────────────────
export const Default:      Story = { name: 'State / Default',      args: { placeholder: 'Enter your name' } };
export const WithLabel:    Story = { name: 'State / With Label',    args: { label: 'Full Name', placeholder: 'Enter your name' } };
export const WithHint:     Story = { name: 'State / With Hint',     args: { label: 'Email', placeholder: 'you@example.com', hint: 'We never share your email.', type: 'email' } };
export const ErrorState:   Story = { name: 'State / Error',         args: { label: 'Email', state: 'error', errorMessage: 'Please enter a valid email.', type: 'email' } };
export const SuccessState: Story = { name: 'State / Success',       args: { label: 'Username', state: 'success', hint: 'Username is available.' } };
export const Disabled:     Story = { name: 'State / Disabled',      args: { label: 'Account ID', placeholder: 'Auto-generated', disabled: true } };

// ── Sizes ──────────────────────────────────────────────────────────
export const SizeDefault: Story = { name: 'Size / Default (50px)', args: { label: 'Name', placeholder: 'Enter your name' } };
export const SizeLg:      Story = { name: 'Size / Large (80px)',   args: { label: 'Name', placeholder: 'Enter your name', inputSize: 'lg' } };

// ── Input types ────────────────────────────────────────────────────
export const TypeEmail:    Story = { name: 'Type / Email',    args: { label: 'Email',    placeholder: 'you@example.com', type: 'email' } };
export const TypePassword: Story = { name: 'Type / Password', args: { label: 'Password', placeholder: '••••••••',        type: 'password' } };
export const TypeNumber:   Story = { name: 'Type / Number',   args: { label: 'Quantity', placeholder: '1',              type: 'number' } };
export const TypeSearch:   Story = { name: 'Type / Search',   args: { placeholder: 'Search products…', type: 'search' } };

// ── Select ─────────────────────────────────────────────────────────
export const Select: Story = {
  name: 'Form Type / Select',
  args: {
    label: 'Category', formType: 'select', placeholder: 'Select a category',
    options: [
      { value: 'clothes', label: 'Clothing' },
      { value: 'electronics', label: 'Electronics' },
      { value: 'furniture', label: 'Furniture' },
    ],
  },
};
export const SelectLg: Story = {
  name: 'Form Type / Select Lg',
  args: { ...Select.args, inputSize: 'lg' },
};

// ── Textarea ───────────────────────────────────────────────────────
export const Textarea: Story = {
  name: 'Form Type / Textarea',
  args: { label: 'Message', formType: 'textarea', placeholder: 'Write your message here…', rows: 5 },
};
export const TextareaError: Story = {
  name: 'Form Type / Textarea Error',
  args: { label: 'Message', formType: 'textarea', state: 'error', errorMessage: 'Message is required.', rows: 5 },
};

// ── File ───────────────────────────────────────────────────────────
export const FileUpload:   Story = { name: 'Form Type / File',    args: { label: 'Attachment', formType: 'file', placeholder: 'No file chosen' } };
export const FileUploadLg: Story = { name: 'Form Type / File Lg', args: { label: 'Attachment', formType: 'file', placeholder: 'No file chosen', inputSize: 'lg' } };

// ── Playground ─────────────────────────────────────────────────────
export const Playground: Story = {
  name: 'Playground',
  args: { label: 'Label', placeholder: 'Placeholder', state: 'default', hint: 'Helper text', errorMessage: 'Error message' },
};