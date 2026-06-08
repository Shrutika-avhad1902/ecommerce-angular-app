import type { Meta, StoryObj } from '@storybook/angular';
import { ImageComponent } from './image.component';

const SAMPLE_URL = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80';
const PORTRAIT_URL = 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80';

const meta: Meta<ImageComponent> = {
  title: 'Components/UI Elements/Image',
  component: ImageComponent,
  tags: ['autodocs'],
  argTypes: {
    src: {
      control: 'text',
      description: 'Image URL (leave blank to see placeholder)',
    },
    alt: {
      control: 'text',
      description: 'Accessible alt text',
    },
    fit: {
      control: 'select',
      options: ['cover', 'contain'],
      description: 'CSS object-fit mode',
    },
    ratio: {
      control: 'select',
      options: ['square', 'landscape', 'portrait', 'auto'],
      description: 'Aspect ratio of the image container',
    },
    radius: {
      control: 'select',
      options: ['none', 'sm', 'md', 'full'],
      description: 'Corner rounding',
    },
    caption: {
      control: 'text',
      description: 'Optional figcaption below the image',
    },
    loading: {
      control: 'select',
      options: ['eager', 'lazy'],
      description: 'Browser loading strategy',
    },
  },
  args: {
    src: SAMPLE_URL,
    alt: 'Sample product image',
    fit: 'cover',
    ratio: 'landscape',
    radius: 'none',
    caption: '',
    loading: 'eager',
  },
};

export default meta;
type Story = StoryObj<ImageComponent>;

// ─── Aspect ratios ────────────────────────────────────────────────

export const Landscape: Story = {
  name: 'Ratio / Landscape (16:9)',
  args: { src: SAMPLE_URL, ratio: 'landscape' },
};

export const Square: Story = {
  name: 'Ratio / Square (1:1)',
  args: { src: SAMPLE_URL, ratio: 'square' },
};

export const Portrait: Story = {
  name: 'Ratio / Portrait (3:4)',
  args: { src: PORTRAIT_URL, ratio: 'portrait', alt: 'Portrait model' },
};

// ─── Fit modes ────────────────────────────────────────────────────

export const FitCover: Story = {
  name: 'Fit / Cover',
  args: { src: SAMPLE_URL, fit: 'cover', ratio: 'landscape' },
};

export const FitContain: Story = {
  name: 'Fit / Contain',
  args: { src: SAMPLE_URL, fit: 'contain', ratio: 'landscape' },
};

// ─── Radius ───────────────────────────────────────────────────────

export const RadiusSm: Story = {
  name: 'Radius / Small (5px)',
  args: { src: SAMPLE_URL, radius: 'sm', ratio: 'landscape' },
};

export const RadiusMd: Story = {
  name: 'Radius / Medium (10px)',
  args: { src: SAMPLE_URL, radius: 'md', ratio: 'landscape' },
};

export const RadiusFull: Story = {
  name: 'Radius / Circle (avatar)',
  args: { src: PORTRAIT_URL, radius: 'full', ratio: 'square', alt: 'User avatar' },
};

// ─── Caption ──────────────────────────────────────────────────────

export const WithCaption: Story = {
  name: 'With Caption',
  args: {
    src: SAMPLE_URL,
    ratio: 'landscape',
    radius: 'sm',
    caption: 'Minimalist watch — Summer Collection 2025',
  },
};

// ─── Loading modes ────────────────────────────────────────────────

export const EagerLoading: Story = {
  name: 'Loading / Eager',
  args: { src: SAMPLE_URL, loading: 'eager' },
};

export const LazyLoading: Story = {
  name: 'Loading / Lazy',
  args: { src: SAMPLE_URL, loading: 'lazy' },
};

// ─── Placeholder (no src) ─────────────────────────────────────────

export const NoSource: Story = {
  name: 'Placeholder / No src',
  args: { src: '', alt: 'Unavailable', ratio: 'landscape' },
};

// ─── Playground ───────────────────────────────────────────────────

export const Playground: Story = {
  name: 'Playground',
  args: {
    src: SAMPLE_URL,
    alt: 'Sample image',
    fit: 'cover',
    ratio: 'landscape',
    radius: 'none',
    caption: '',
    loading: 'eager',
  },
};
