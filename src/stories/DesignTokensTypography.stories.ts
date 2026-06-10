import type { Meta, StoryObj } from '@storybook/angular';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'sb-type-row',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex items-baseline gap-[24px] py-[12px] border-b border-border-light last:border-0">
      <code class="font-montserrat text-[11px] text-primary bg-surface px-[6px] py-[2px] rounded w-[160px] shrink-0">{{ token }}</code>
      <span class="font-montserrat text-muted text-[11px] w-[200px] shrink-0">{{ spec }}</span>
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

@Component({
  selector: 'sb-type-scale',
  standalone: true,
  imports: [CommonModule, TypeRowComponent],
  template: `
    <div class="p-[40px] bg-white">
      <h2 class="font-montserrat font-bold text-[24px] text-title mb-[8px]">Typography Tokens</h2>
      <p class="font-montserrat text-[14px] text-muted mb-[32px]">
        Font family: <strong>Montserrat</strong> →
        <code class="bg-surface px-1 rounded text-sm border border-border-light">font-montserrat</code>
      </p>

      <div class="flex flex-col">
        <sb-type-row
          token="text-display"
          spec="58px / 80px · Bold · 0.2px"
          sample="Display Heading (H1)"
          [style]="{'font-size':'58px','line-height':'80px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42','letter-spacing':'0.2px'}">
        </sb-type-row>
        <sb-type-row
          token="text-heading-xl"
          spec="40px / 50px · Bold · 0.2px"
          sample="Section Heading (H2)"
          [style]="{'font-size':'40px','line-height':'50px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42','letter-spacing':'0.2px'}">
        </sb-type-row>
        <sb-type-row
          token="text-heading-lg"
          spec="24px / 32px · Bold · 0.1px"
          sample="Card Title (H3)"
          [style]="{'font-size':'24px','line-height':'32px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42','letter-spacing':'0.1px'}">
        </sb-type-row>
        <sb-type-row
          token="text-heading-md"
          spec="20px / 28px · Bold · 0.1px"
          sample="Sub-section (H4)"
          [style]="{'font-size':'20px','line-height':'28px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42','letter-spacing':'0.1px'}">
        </sb-type-row>
        <sb-type-row
          token="text-heading-sm"
          spec="16px / 24px · Bold · 0.1px"
          sample="Label Heading (H5)"
          [style]="{'font-size':'16px','line-height':'24px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42','letter-spacing':'0.1px'}">
        </sb-type-row>
        <sb-type-row
          token="text-heading-xs"
          spec="14px / 24px · Bold · 0.2px"
          sample="Caption Heading (H6)"
          [style]="{'font-size':'14px','line-height':'24px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42','letter-spacing':'0.2px'}">
        </sb-type-row>
        <sb-type-row
          token="text-btn"
          spec="14px / 22px · Bold · 0.2px"
          sample="Button Label"
          [style]="{'font-size':'14px','line-height':'22px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#252B42','letter-spacing':'0.2px'}">
        </sb-type-row>
        <sb-type-row
          token="text-body"
          spec="14px / 20px · Regular · 0.2px"
          sample="Body paragraph text — regular weight"
          [style]="{'font-size':'14px','line-height':'20px','font-weight':'400','font-family':'Montserrat,sans-serif','color':'#737373','letter-spacing':'0.2px'}">
        </sb-type-row>
        <sb-type-row
          token="text-link"
          spec="14px / 24px · Bold · 0.1px"
          sample="Clickable link text"
          [style]="{'font-size':'14px','line-height':'24px','font-weight':'700','font-family':'Montserrat,sans-serif','color':'#23A6F0','letter-spacing':'0.1px'}">
        </sb-type-row>
      </div>
    </div>
  `,
})
class TypeScaleComponent {}

const meta: Meta<TypeScaleComponent> = {
  title: 'Design Tokens/Typography',
  component: TypeScaleComponent,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<TypeScaleComponent>;

export const AllTypeStyles: Story = {
  name: 'All Type Styles (Montserrat)',
};
