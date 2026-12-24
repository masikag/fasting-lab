import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet, Footer],
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.css',
})
export class AuthLayout {}

// Sem pišemo lastnosti, metode, konstruktorje, lifecycle hooks in dostop do servisov
