import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';


@Component({
selector: 'app-bmi',
imports:[RouterModule,CommonModule,FormsModule],
templateUrl: './bmi.component.html',
styleUrl: './bmi.component.scss'
})
export class BmiComponent {
weight = null as number | null;
height = null as number | null; // cm
result: string | null = null;


calculate() {
if (!this.weight || !this.height) { this.result = null; return; }
const h = this.height / 100;
const bmi = this.weight / (h * h);
this.result = bmi.toFixed(2) + ' — ' + (bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese');
}


reset() { this.weight = null; this.height = null; this.result = null; }
}