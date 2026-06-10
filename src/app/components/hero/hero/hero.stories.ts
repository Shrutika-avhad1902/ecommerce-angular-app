import type { Meta, StoryObj } from '@storybook/angular';
import { HeroComponent, DEFAULT_SLIDES, type HeroSlide } from './hero.component';

const meta: Meta<HeroComponent> = {
  title: 'Components/Hero',
  component: HeroComponent,
  tags: ['autodocs'],
  argTypes: {
    autoPlayInterval: {
      control: { type: 'number', min: 0, step: 500 },
      description: 'Auto-play interval in ms. Set to 0 to disable auto-advance.',
    },
    imageLoading: {
      control: { type: 'inline-radio' },
      options: ['lazy', 'eager'],
      description: 'Browser loading hint for non-first slide images.',
    },
    eagerLoadAllSlides: {
      control: { type: 'boolean' },
      description: 'If true with eager mode, binds src for all slides on first render.',
    },
    slides: {
      control: false,
      description: 'Array of HeroSlide objects. The `layout` field on each slide selects the visual variant.',
    },
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<HeroComponent>;

/** Helper: render a single slide with auto-play disabled */
const single = (slide: HeroSlide): Pick<HeroComponent, 'slides' | 'autoPlayInterval'> => ({
  slides: [slide],
  autoPlayInterval: 0,
});

// ─── Individual slide stories ────────────────────────────────────────────────

export const Slide1_FullCoverLeft: Story = {
  name: 'Slide 1 — Full Cover Left (3017:10713)',
  args: single(DEFAULT_SLIDES[0]),
};

export const Slide2_GradientCard: Story = {
  name: 'Slide 2 — Gradient Card (3017:10770)',
  args: single(DEFAULT_SLIDES[1]),
};

export const Slide2_Custom: Story = {
  name: 'Slide 2 Custom Variant',
  args: single({
    id: 99,
    headline: 'Custom Headline',
    description: 'Your custom description here',
    ctaLabel: 'Custom CTA',
    imageAlt: 'Custom image',
    bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    modelImageUrl: 'https://via.placeholder.com/400',
    theme: 'light',
    ctaVariant: 'primary',
  }),
};

export const Slide3_FullCoverCentered: Story = {
  name: 'Slide 3 — Full Cover Centered (3017:10947)',
  args: single(DEFAULT_SLIDES[2]),
};

export const Slide4_BlackFridayCentered: Story = {
  name: 'Slide 4 — Black Friday Centered (3017:11101)',
  args: single(DEFAULT_SLIDES[3]),
};

export const Slide5_CategoryGrid: Story = {
  name: 'Slide 5 — Category Grid (3017:11275)',
  args: single(DEFAULT_SLIDES[4]),
};

export const Slide6_FlankingModels: Story = {
  name: 'Slide 6 — Flanking Models (3017:11466)',
  args: single(DEFAULT_SLIDES[5]),
};

export const Slide7_FullCoverLeftSmall: Story = {
  name: 'Slide 7 — Full Cover Left Small (3017:11603)',
  args: single(DEFAULT_SLIDES[6]),
};

export const Slide8_GradientProduct: Story = {
  name: 'Slide 8 — Gradient Product (3017:11763)',
  args: single(DEFAULT_SLIDES[7]),
};

export const Slide9_SplitScreen: Story = {
  name: 'Slide 9 — Split Screen (3017:13033)',
  args: single(DEFAULT_SLIDES[8]),
};

export const Slide10_PhotoProduct: Story = {
  name: 'Slide 10 — Photo + Product (3017:13507)',
  args: single(DEFAULT_SLIDES[9]),
};

// ─── Full carousel story ─────────────────────────────────────────────────────

export const AllSlides: Story = {
  name: 'All 10 Slides — Full Carousel',
  args: {
    slides: DEFAULT_SLIDES,
    autoPlayInterval: 4000,
  },
};

export const LazyLoadingDemo: Story = {
  name: 'Lazy Loading Demo (Active + Next)',
  args: {
    slides: DEFAULT_SLIDES,
    autoPlayInterval: 0,
    imageLoading: 'lazy',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Use this story to demo strong lazy loading. Open DevTools Network tab, filter by Img, enable Disable cache, hard refresh this story, and verify only active and next slide images are fetched initially.',
      },
    },
  },
};

export const EagerComparisonDemo: Story = {
  name: 'Eager Comparison Demo',
  args: {
    slides: DEFAULT_SLIDES,
    autoPlayInterval: 0,
    imageLoading: 'eager',
    eagerLoadAllSlides: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Comparison story. This mode intentionally enables eagerLoadAllSlides so all slide images are requested on first load. Compare against Lazy Loading Demo to show the network difference clearly.',
      },
    },
  },
};
