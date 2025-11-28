import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-home-components',
  imports: [CommonModule],
  templateUrl: './home-components.html',
  styleUrls: ['./home-components.css'],
})
export class HomeComponents {
  constructor(private router: Router) {}

  goToPersonajes(): void {
    // Navigate programmatically to ensure router processes the navigation immediately
    this.router.navigateByUrl('/personajes').catch(err => console.error('Navigation error:', err));
  }
}