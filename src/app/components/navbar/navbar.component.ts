import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  sidebarOpen = false;

  navLinks = [
    { label: 'Home', path: '/' },
    { label: 'BMI', path: '/bmi' },
    { label: 'Age', path: '/age' },
    { label: 'Loan', path: '/loan' },
    { label: 'Converter', path: '/converter' },
    { label: 'CGPA', path: '/cgpa' },
    { label: 'About', path: '/about' },
    { label: 'Blogs', path: '/blogs' },
    { label: 'Contact', path: '/contact' },
    { label: 'Privacy', path: '/privacy' }
  ];

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar() {
    this.sidebarOpen = false;
  }
}
