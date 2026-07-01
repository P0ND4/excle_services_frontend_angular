import { Component, input } from '@angular/core';

@Component({
  selector: 'app-form-field',
  standalone: true,
  templateUrl: './form-field.html',
})
export class FormFieldComponent {
  label = input<string>('');
  error = input<string>('');
  required = input(false);
}
