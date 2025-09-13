import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterModule,CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
tools = [
{ name: 'BMI Calculator', link: '/bmi', icon: 'bi-heart-pulse', desc: 'Health BMI' },
{ name: 'Age Calculator', link: '/age', icon: 'bi-calendar3', desc: 'Find age from DOB' },
{ name: 'Loan/EMI', link: '/loan', icon: 'bi-currency-exchange', desc: 'Loan monthly EMI' },
{ name: 'Unit Converter', link: '/converter', icon: 'bi-arrow-left-right', desc: 'Length, Temp, Weight' },
{ name: 'CGPA Calculator', link: '/cgpa', icon: 'bi-mortarboard', desc: 'Student CGPA' }
];
} 
