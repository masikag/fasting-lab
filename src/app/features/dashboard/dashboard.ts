import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard',
  styleUrls: [
    './dashboard.css',
    './dashboard-inactive.css',
    './dashboard-active.css',
    './dashboard-fields.css',
  ],
  templateUrl: './dashboard.html',
})
export class Dashboard {}
