import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type InputState = 'default' | 'error' | 'success';
export type InputType  = 'text' | 'email' | 'password' | 'number' | 'search';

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
  @Input() label: string = '';
  @Input() placeholder: string = 'Enter value';
  @Input() state: InputState = 'default';
  @Input() type: InputType = 'text';
  @Input() disabled: boolean = false;
  @Input() errorMessage: string = '';
  @Input() hint: string = '';

  value: string = '';
  onChange  = (_: string) => {};
  onTouched = () => {};

  writeValue(val: string): void       { this.value = val ?? ''; }
  registerOnChange(fn: (_: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void         { this.onTouched = fn; }
  setDisabledState(d: boolean): void  { this.disabled = d; }

  onInput(event: Event): void {
    this.value = (event.target as HTMLInputElement).value;
    this.onChange(this.value);
  }

  get borderClass(): string {
    if (this.state === 'error')   return 'border-danger   focus:ring-2 focus:ring-danger/30';
    if (this.state === 'success') return 'border-success  focus:ring-2 focus:ring-success/30';
    return 'border-[#e6e6e6] focus:ring-2 focus:ring-primary/30';
  }
}
