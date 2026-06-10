import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type CheckboxVariant = 'checkbox' | 'radio' | 'switch';

@Component({
  selector: 'app-checkbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkbox.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxComponent),
      multi: true,
    },
  ],
})
export class CheckboxComponent implements ControlValueAccessor {
  @Input() variant: CheckboxVariant = 'checkbox';
  @Input() label   = '';
  @Input() disabled = false;

  checked = false;
  focused = false;

  onChange  = (_: boolean) => {};
  onTouched = () => {};

  writeValue(val: boolean): void { this.checked = !!val; }
  registerOnChange(fn: (_: boolean) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void          { this.onTouched = fn; }
  setDisabledState(d: boolean): void               { this.disabled = d; }

  toggle(): void {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.onChange(this.checked);
    this.onTouched();
  }

  onFocus(): void  { this.focused = true; }
  onBlur(): void   { this.focused = false; this.onTouched(); }

  /** Classes for the checkbox/radio square or circle control */
  get boxClasses(): string {
    const base = this.variant === 'radio'
      ? 'w-[25px] h-[25px] rounded-full'
      : 'w-[25px] h-[25px] rounded-[5px]';
    if (this.disabled)       return `${base} bg-form-disabled border-2 border-border-check`;
    if (this.checked)        return `${base} bg-primary border-2 border-primary`;
    if (this.focused)        return `${base} bg-white border border-primary`;
    return                          `${base} bg-white border border-border-check`;
  }

  /** Classes for the switch track */
  get trackClasses(): string {
    if (this.checked) return 'relative w-[45px] h-[25px] rounded-full bg-primary';
    return                   'relative w-[45px] h-[25px] rounded-full bg-form-bg border border-border-thumb';
  }

  /** Classes for the switch thumb position */
  get thumbClasses(): string {
    const base = 'absolute top-[3px] w-[19px] h-[19px] rounded-full transition-transform duration-200';
    if (this.checked) return `${base} translate-x-[23px] bg-white`;
    return                   `${base} translate-x-[3px] bg-form-thumb border border-border-thumb`;
  }
}