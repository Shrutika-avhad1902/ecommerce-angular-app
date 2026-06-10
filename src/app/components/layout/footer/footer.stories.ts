import type { Meta, StoryObj } from '@storybook/angular';
import {
  FOOTER_BRAND_NAME,
  FOOTER_CONTACT_DETAILS,
  FOOTER_CONTACT_LINES,
  FOOTER_CONTACT_TITLE,
  FOOTER_CTA_BANNER,
  FOOTER_EXTENDED_LINK_GROUPS,
  FOOTER_FEATURE_CARDS,
  FOOTER_LEGAL_TEXT,
  FOOTER_LINK_GROUPS,
  FOOTER_SOCIAL_LINKS,
  FOOTER_SUBSCRIBE_HELPER,
  FOOTER_THREE_COL_LINK_GROUPS,
} from './footer.data';
import { FooterComponent } from './footer.component';

const meta: Meta<FooterComponent> = {
  title: 'Components/Layout/Footer',
  component: FooterComponent,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Six footer variants from the Figma E-commerce UI Kit, all driven by a single component with a `variant` input.',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['four-col', 'three-col', 'dark', 'contact-cta', 'feature-cards', 'newsletter'],
      description: 'Selects which footer layout to render.',
    },
  },
};

export default meta;

type Story = StoryObj<FooterComponent>;

/* ── Variant 1: four-col (desktop-footer-1) ──────────────────────────── */
export const FourCol: Story = {
  name: 'four-col — desktop-footer-1',
  args: {
    variant:       'four-col',
    contactTitle:  FOOTER_CONTACT_TITLE,
    contactLines:  FOOTER_CONTACT_LINES,
    socialLinks:   FOOTER_SOCIAL_LINKS,
    linkGroups:    FOOTER_LINK_GROUPS,
    legalText:     FOOTER_LEGAL_TEXT,
  },
};

/* ── Variant 2: contact-cta (desktop-footer-2) ───────────────────────── */
export const ContactCta: Story = {
  name: 'contact-cta — desktop-footer-2',
  args: {
    variant:        'contact-cta',
    ctaBanner:      FOOTER_CTA_BANNER,
    linkGroups:     FOOTER_EXTENDED_LINK_GROUPS,
    contactDetails: FOOTER_CONTACT_DETAILS,
    socialLinks:    FOOTER_SOCIAL_LINKS,
    legalText:      FOOTER_LEGAL_TEXT,
  },
};

/* ── Variant 3: feature-cards (desktop-footer-3) ─────────────────────── */
export const FeatureCards: Story = {
  name: 'feature-cards — desktop-footer-3',
  args: {
    variant:        'feature-cards',
    featureCards:   FOOTER_FEATURE_CARDS,
    linkGroups:     FOOTER_EXTENDED_LINK_GROUPS,
    contactDetails: FOOTER_CONTACT_DETAILS,
    ctaBanner:      FOOTER_CTA_BANNER,
  },
};

/* ── Variant 4: three-col (desktop-footer-4) ─────────────────────────── */
export const ThreeCol: Story = {
  name: 'three-col — desktop-footer-4',
  args: {
    variant:      'three-col',
    contactTitle: FOOTER_CONTACT_TITLE,
    contactLines: FOOTER_CONTACT_LINES,
    socialLinks:  FOOTER_SOCIAL_LINKS,
    linkGroups:   FOOTER_THREE_COL_LINK_GROUPS,
  },
};

/* ── Variant 5: dark (desktop-footer-5) ──────────────────────────────── */
export const Dark: Story = {
  name: 'dark — desktop-footer-5',
  args: {
    variant:      'dark',
    contactTitle: FOOTER_CONTACT_TITLE,
    contactLines: FOOTER_CONTACT_LINES,
    socialLinks:  FOOTER_SOCIAL_LINKS,
    linkGroups:   FOOTER_THREE_COL_LINK_GROUPS,
    legalText:    FOOTER_LEGAL_TEXT,
  },
};

/* ── Variant 6: newsletter (desktop-footer-6) ────────────────────────── */
export const Newsletter: Story = {
  name: 'newsletter — desktop-footer-6',
  args: {
    variant:             'newsletter',
    brandName:           FOOTER_BRAND_NAME,
    socialLinks:         FOOTER_SOCIAL_LINKS,
    linkGroups:          FOOTER_EXTENDED_LINK_GROUPS,
    contactTitle:        FOOTER_CONTACT_TITLE,
    subscribeHelperText: FOOTER_SUBSCRIBE_HELPER,
    legalText:           FOOTER_LEGAL_TEXT,
  },
};
