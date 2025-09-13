import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-age',
  imports:[RouterModule,FormsModule,CommonModule],
  templateUrl: './age.component.html',
  styleUrls: ['./age.component.scss']
})
export class AgeComponent {
  dob: string = '';
  ageStr: string | null = null;

  calculate() {
    if (!this.dob) {
      this.ageStr = null;
      return;
    }

    const birthDate = new Date(this.dob);
    const today = new Date();
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    this.ageStr = `${years} years, ${months} months, ${days} days`;
  }

  reset() {
    this.dob = '';
    this.ageStr = null;
  }
}
