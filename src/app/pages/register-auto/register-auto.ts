import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MATERIAL_IMPORTS } from '../../shared/material';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-register-auto',
  imports: [CommonModule,
    ...MATERIAL_IMPORTS,
  ReactiveFormsModule],
  templateUrl: './register-auto.html',
  styleUrl: './register-auto.scss',
})
export class RegisterAuto {

  form = new FormGroup({
    placa: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[A-Z]{3}\d{4}$/)
    ]),
    color: new FormControl('', Validators.required),
    modelo: new FormControl('', Validators.required),
    chasis: new FormControl('', Validators.required)
  });

}
