import type { Meta, StoryObj } from '@storybook/angular';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

// ─── Inline token-viewer components ──────────────────────────────

@Component({
  selector: 'sb-color-swatch',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col gap-[6px] w-[120px]">
      <div class="w-full h-[80px] rounded-[5px] border border-border-light shadow-sm"
           [style.background]="hex"></div>
      <p class="font-montserrat font-bold text-[12px] text-title m-0">{{ name }}</p>
      <p class="font-montserrat text-[11px] text-muted m-0">{{ hex }}</p>
    </div>
  `,
})
class ColorSwatchComponent {
  @Input() name = '';
  @Input() hex = '';
}

@Component({
  selector: 'sb-type-row',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex items-baseline gap-[24px] py-[8px] border-b border-border-light last:border-0">
      <span class="font-montserrat text-[12px] text-muted w-[120px] shrink-0">{{ token }}</span>
      <span class="font-montserrat text-muted text-[11px] w-[160px] shrink-0">{{ spec }}</span>
      <span class="font-montserrat" [ngStyle]="style">{{ sample }}</span>
    </div>
  `,
})
class TypeRowComponent {
  @Input() token = '';
  @Input() spec = '';
  @Input() sample = 'The quick brown fox';
  @Input() style: Record<string, string> = {};
}

// ─── Color palette section ────────────────────────────────────────

@Component({
  selector: 'sb-color-palette',
  standalone: true,
  imports: [CommonModule, ColorSwatchComponent],
  template: `
    <div class="p-[40px] bg-white font-montserrat">
      <h2 class="font-montserrat font-bold text-[24px] text-title mb-[32px]">Color Tokens</h2>

      <h3 class="font-montserrat font-bold text-[16px] text-muted uppercase tracking-widest mb-[16px]">Brand</h3>
      <div class="flex flex-wrap gap-[20px] mb-[40px]">
        <sb-color-swatch name="primary"         hex="#23A6F0"></sb-color-swatch>
        <sb-color-swatch name="primary-dark"    hex="#1a8fd1"></sb-color-swatch>
        <sb-color-swatch name="primary-darker"  hex="#1680bc"></sb-color-swatch>
      </div>

      <h3 class="font-montserrat font-bold text-[16px] text-muted uppercase tracking-widest mb-[16px]">Text</h3>
      <div class="flex flex-wrap gap-[20px] mb-[40px]">
        <sb-color-swatch name="title"   hex="#252B42"></sb-color-swatch>
        <sb-color-swatch name="muted"   hex="#737373"></sb-color-swatch>
        <sb-color-swatch name="light"   hex="#BDBDBD"></sb-color-swatch>
        <sb-color-swatch name="surface" hex="#FAFAFA"></sb-color-swatch>
      </div>

      <h3 class="font-montserrat font-bold text-[16px] text-muted uppercase tracking-widest mb-[16px]">Semantic</h3>
      <div class="flex flex-wrap gap-[20px] mb-[40px]">
        <sb-color-swatch name="success" hex="#2DC071"></sb-color-swatch>
        <sb-color-swatch name="danger"  hex="#E74040"></sb-color-swatch>
        <sb-color-swatch name="warning" hex="#F0A500"></sb-color-swatch>
      </div>

      <h3 class="font-montserrat font-bold text-[16px] text-muted uppercase tracking-widest mb-[16px]">Border</h3>
      <div class="flex flex-wrap gap-[20px] mb-[40px]">
        <sb-color-swatch name="border"       hex="#E8E8E8"></sb-color-swatch>
        <sb-color-swatch name="border-light" hex="#EDEDED"></sb-color-swatch>
        <sb-color-swatch name="border-input" hex="#E6E6E6"></sb-color-swatch>
        <sb-color-swatch name="border-card"  hex="#DEDEDE"></sb-color-swatch>
      </div>

      <h3 class="font-montserrat font-bold text-[16px] text-muted uppercase tracking-widest mb-[16px]">Surface</h3>
      <div class="flex flex-wrap gap-[20px]">
        <sb-color-swatch name="surface"      hex="#FAFAFA"></sb-color-swatch>
        <sb-color-swatch name="surface-dark" hex="#23262F"></sb-color-swatch>
      </div>
    </div>
  `,
})
class ColorPaletteComponent {}

// ─── Typography scale section ─────────────────────────────────────

@Component({
  selector: 'sb-type-scale',
  standalone: true,
  imports: [CommonModule, TypeRowComponent],
  template: `
    <div class="p-[40px] bg-white font-montserrat">
      <h2 class="font-montserrat font-bold text-[24px] text-title mb-[8px]">Typography Tokens</h2>
      <p class="text-muted font-montserrat text-[14px] mb-[32px]">Font family: <strong>Montserrat</strong> — maps to <code class="bg-surface px-1 rounded text-sm">font-montserrat</code></p>

      <div class="flex flex-col">
        <sb-type-row token="text-display"    spec="58px / 80px — Bold"   sample="Display Heading (H1)"   [style]="{'font-size':'58px','line-height':'80px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42'}"></sb-type-row>
        <sb-type-row token="text-heading-xl" spec="40px / 50px — Bold"   sample="Section Heading (H2)"   [style]="{'font-size':'40px','line-height':'50px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42'}"></sb-type-row>
        <sb-type-row token="text-heading-lg" spec="24px / 32px — Bold"   sample="Card Title (H3)"        [style]="{'font-size':'24px','line-height':'32px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42'}"></sb-type-row>
        <sb-type-row token="text-heading-md" spec="20px / 28px — Bold"   sample="Sub-section (H4)"       [style]="{'font-size':'20px','line-height':'28px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42'}"></sb-type-row>
        <sb-type-row token="text-heading-sm" spec="16px / 24px — Bold"   sample="Label Heading (H5)"     [style]="{'font-size':'16px','line-height':'24px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42'}"></sb-type-row>
        <sb-type-row token="text-heading-xs" spec="14px / 24px — Bold"   sample="Caption Heading (H6)"   [style]="{'font-size':'14px','line-height':'24px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42'}"></sb-type-row>
        <sb-type-row token="text-btn"        spec="14px / 22px — Bold"   sample="Button Label"           [style]="{'font-size':'14px','line-height':'22px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42'}"></sb-type-row>
        <sb-type-row token="text-body"       spec="14px / 20px — Regular" sample="Body paragraph text"   [style]="{'font-size':'14px','line-height':'20px','font-weight':'400','font-family':'Montserrat,sans-serif','color':'#737373'}"></sb-type-row>
        <sb-type-row token="text-link"       spec="14px / 24px — Bold"   sample="Clickable link"         [style]="{'font-size':'14px','line-height':'24px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#23A6F0'}"></sb-type-row>
      </div>
    </div>
  `,
})
class TypeScaleComponent {}

// ─── Stories ─────────────────────────────────────────────────────

const colorMeta: Meta<ColorPaletteComponent> = {
  title: 'Design Tokens/Colors',
  component: ColorPaletteComponent,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default colorMeta;
type ColorStory = StoryObj<ColorPaletteComponent>;

export const AllColors: ColorStory = {
  name: 'All Color Tokens',
};
