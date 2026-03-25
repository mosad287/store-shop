CustomerFormComponent (Reactive Forms + Angular Material)

What this provides
- `CustomerFormComponent` — a reusable Angular component that implements a reactive form to create a customer with the following fields and validations:
  - name: required
  - email: required, must be a valid email
  - phone: required, pattern (accepts +, digits, spaces, dashes, parentheses, dots)

Files added
- src/app/customer-form/customer-form.component.ts
- src/app/customer-form/customer-form.component.html
- src/app/customer-form/customer-form.component.scss
- src/app/customer-form/customer-form.module.ts

Usage / Integration
1. Install Angular Material (if not already):

   npm install @angular/material @angular/cdk @angular/animations

2. In your top-level module (usually `AppModule`) import `BrowserAnimationsModule` and optionally global Material theming:

   import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
   // in @NgModule imports: [ BrowserAnimationsModule, ... ]

3. Import the feature module `CustomerFormModule` where you want to use the component (e.g., AppModule):

   import { CustomerFormModule } from './app/customer-form/customer-form.module';

   @NgModule({
     imports: [CustomerFormModule, ...]
   })

4. Use the component in a template:

   <app-customer-form (create)="onCreateCustomer($event)"></app-customer-form>

   The component emits a `create` event with the created customer object when the form is valid and submitted.

Phone pattern notes
- The component uses a permissive phone regex: ^[+]?[(]?[0-9]{1,4}[)]?[-\\s.\\/0-9]*$ which allows country codes (prefixed with +), optional parentheses, spaces, dashes, dots and slashes. If you prefer stricter checks (for example 10-digit US numbers), replace the pattern with `^[0-9]{10}$` in `customer-form.component.ts` and `customer-form.module.ts`.

Quick test
- Run your Angular dev server (typical CLI):

  ng serve

- Open the app and place <app-customer-form> in a page to see the form. Fill and submit — on valid submission the component emits the `create` event.

Next steps / improvements
- Add unit tests for the component (TestBed + Jasmine/Karma)
- Add an input to prefill the form for edits
- Add phone input masking with ngx-mask or use Google's libphonenumber for parsing/validation

Created by assistant — drop me a message if you want stricter phone validation or tests added.
