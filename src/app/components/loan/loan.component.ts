import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-loan',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './loan.component.html',
  styleUrls: ['./loan.component.scss']
})
export class LoanComponent {
  loanAmount: number = null!;
  interestRate: number = null!;
  durationYears: number = null!;

  emi: number | null = null;
  totalPayment: number | null = null;
  totalInterest: number | null = null;

  calculateEMI() {
    if (this.loanAmount && this.interestRate && this.durationYears) {
      const P = this.loanAmount;
      const R = this.interestRate / 12 / 100; // monthly interest rate
      const N = this.durationYears * 12; // total months

      this.emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
      this.totalPayment = this.emi * N;
      this.totalInterest = this.totalPayment - P;
    }
  }
}
