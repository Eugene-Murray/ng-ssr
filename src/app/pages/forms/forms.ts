import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { InputNumber } from 'primeng/inputnumber';
import { Password } from 'primeng/password';
import { InputMask } from 'primeng/inputmask';
import { InputOtp } from 'primeng/inputotp';
import { DatePicker } from 'primeng/datepicker';
import { Select } from 'primeng/select';
import { MultiSelect } from 'primeng/multiselect';
import { AutoComplete } from 'primeng/autocomplete';
import { CascadeSelect } from 'primeng/cascadeselect';
import { Listbox } from 'primeng/listbox';
import { Checkbox } from 'primeng/checkbox';
import { RadioButton } from 'primeng/radiobutton';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { Slider } from 'primeng/slider';
import { Rating } from 'primeng/rating';
import { ColorPicker } from 'primeng/colorpicker';
import { Knob } from 'primeng/knob';
import { SelectButton } from 'primeng/selectbutton';
import { FloatLabel } from 'primeng/floatlabel';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { Fluid } from 'primeng/fluid';
import { Divider } from 'primeng/divider';

@Component({
  selector: 'app-forms-page',
  standalone: true,
  imports: [
    FormsModule,
    InputText, Textarea, InputNumber, Password, InputMask, InputOtp,
    DatePicker, Select, MultiSelect, AutoComplete, CascadeSelect, Listbox,
    Checkbox, RadioButton, ToggleSwitch, Slider, Rating, ColorPicker,
    Knob, SelectButton, FloatLabel, IconField, InputIcon, Fluid, Divider,
  ],
  templateUrl: './forms.html',
})
export class FormsPageComponent {
  // Text inputs
  textValue = signal('');
  searchValue = signal('');
  textareaValue = signal('');

  // Numbers
  numberValue = signal<number | null>(null);
  currencyValue = signal<number | null>(1250.75);
  percentValue = signal<number | null>(0.75);

  // Password
  passwordValue = signal('');

  // Mask
  phoneValue = signal('');
  dateValue = signal('');

  // OTP
  otpValue = signal('');

  // DatePicker
  datePickerValue = signal<Date | null>(null);
  dateRangeValue = signal<Date[] | null>(null);

  // Select
  selectValue = signal<any>(null);
  multiSelectValue = signal<any[]>([]);
  autoCompleteValue = signal<any>(null);
  autoCompleteSuggestions = signal<string[]>([]);
  listboxValue = signal<any>(null);
  cascadeValue = signal<any>(null);

  // Toggles
  checkboxValue = signal(false);
  checkboxFruits = signal<string[]>([]);
  radioValue = signal('');
  toggleValue = signal(false);

  // Sliders
  sliderValue = signal(40);
  rangeSliderValue = signal<number[]>([20, 70]);

  // Special
  ratingValue = signal<number | null>(null);
  colorValue = signal('#6366f1');
  knobValue = signal(65);

  // SelectButton
  sizeButtonValue = signal('M');
  paymentButtonValue = signal<string[]>([]);

  // Datasets
  cities = [
    { name: 'New York', code: 'NY' },
    { name: 'London', code: 'LDN' },
    { name: 'Paris', code: 'PRS' },
    { name: 'Berlin', code: 'BRL' },
    { name: 'Tokyo', code: 'TKY' },
    { name: 'Sydney', code: 'SYD' },
  ];

  frameworks = ['Angular', 'React', 'Vue', 'Svelte', 'SolidJS', 'Qwik', 'Astro'];

  countries = [
    {
      name: 'Americas',
      code: 'AM',
      states: [
        {
          name: 'United States',
          code: 'US',
          cities: [{ cname: 'New York', code: 'NY' }, { cname: 'Los Angeles', code: 'LA' }],
        },
        {
          name: 'Canada',
          code: 'CA',
          cities: [{ cname: 'Toronto', code: 'TR' }, { cname: 'Vancouver', code: 'VN' }],
        },
      ],
    },
    {
      name: 'Europe',
      code: 'EU',
      states: [
        {
          name: 'Germany',
          code: 'DE',
          cities: [{ cname: 'Berlin', code: 'BRN' }, { cname: 'Munich', code: 'MCH' }],
        },
        {
          name: 'France',
          code: 'FR',
          cities: [{ cname: 'Paris', code: 'PRS' }, { cname: 'Lyon', code: 'LYN' }],
        },
      ],
    },
  ];

  sizeOptions = [
    { label: 'XS', value: 'XS' },
    { label: 'S', value: 'S' },
    { label: 'M', value: 'M' },
    { label: 'L', value: 'L' },
    { label: 'XL', value: 'XL' },
  ];

  paymentOptions = [
    { label: 'Visa', icon: 'pi pi-credit-card', value: 'visa' },
    { label: 'Paypal', icon: 'pi pi-paypal', value: 'paypal' },
    { label: 'Crypto', icon: 'pi pi-bitcoin', value: 'crypto' },
  ];

  fruits = [
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Cherry', value: 'cherry' },
    { label: 'Mango', value: 'mango' },
  ];

  searchFrameworks(event: { query: string }) {
    const q = event.query.toLowerCase();
    this.autoCompleteSuggestions.set(
      this.frameworks.filter((f) => f.toLowerCase().startsWith(q))
    );
  }
}
