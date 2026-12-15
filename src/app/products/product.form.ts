import { Router, RouterLink } from '@angular/router';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { ProductPayload } from './product.model';
import { ProductService } from './product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './product.form.html',
})
export class ProductForm implements OnInit {
  id = input<string>();
  private fb = inject(FormBuilder);
  private service = inject(ProductService);
  private router = inject(Router);

  readonly isEdit = computed(() => !!this.id());
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: [''],
    price: [0, [Validators.required, Validators.min(1)]],
    category: ['', Validators.required],
    stock: [0, Validators.min(0)],
  });

  ngOnInit() {
    const id = this.id();
    if (id) {
      this.service.getById(+id).subscribe({
        next: (p) => this.form.patchValue(p),
        error: (err) => this.error.set(err.message),
      });
    }
  }

  invalid(name: keyof ProductPayload) {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || control.dirty);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.error.set(null);

    const value = this.form.getRawValue();
    const id = this.id();
    const request$ = id ? this.service.update(+id, value) : this.service.create(value);

    request$.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => this.router.navigate(['/products']),
      error: (err) => this.error.set(err.message),
    });
  }
}
