import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type InputState    = 'default' | 'error' | 'success';
export type InputType     = 'text' | 'email' | 'password' | 'number' | 'search';
export type InputFormType = 'input' | 'select' | 'textarea' | 'file';
export type InputSize     = 'default' | 'lg';

export interface SelectOption { value: string; label: string; }

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
})
export class InputComponent implements ControlValueAccessor {
  @Input() label:        string      = '';
  @Input() placeholder:  string      = 'Enter value';
  @Input() state:        InputState  = 'default';
  @Input() type:         InputType   = 'text';
  @Input() formType:     InputFormType = 'input';
  @Input() inputSize:    InputSize   = 'default';
  @Input() disabled:     boolean     = false;
  @Input() errorMessage: string      = '';
  @Input() hint:         string      = '';
  @Input() options:      SelectOption[] = [];
  @Input() rows:         number      = 4;

  value    = '';
  fileName = '';

  onChange  = (_: string) => {};
  onTouched = () => {};

  writeValue(val: string): void { this.value = val ?? ''; }
  registerOnChange(fn: (_: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void         { this.onTouched = fn; }
  setDisabledState(d: boolean): void              { this.disabled = d; }

  onInput(event: Event): void {
    const t = event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    this.value = t.value;
    this.onChange(this.value);
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.fileName = input.files[0].name;
      this.value    = this.fileName;
      this.onChange(this.value);
    }
  }

  /** Combined border + size classes applied via [ngClass] on every field element */
  get fieldClasses(): string {
    const border = this.state === 'error'
      ? 'border-danger focus:ring-2 focus:ring-danger/30'
      : this.state === 'success'
        ? 'border-success focus:ring-2 focus:ring-success/30'
        : 'border-border-input focus:ring-2 focus:ring-primary/30';
    const size = this.inputSize === 'lg'
      ? 'py-[28px] text-heading-md leading-6'
      : 'py-[15px] text-body leading-6';
    return `${border} ${size}`;
  }
}