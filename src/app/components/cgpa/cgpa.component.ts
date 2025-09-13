import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cgpa',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cgpa.component.html',
  styleUrls: ['./cgpa.component.scss']
})
export class CgpaComponent {
  subjects = [
    { name: '', grade: null, credit: null }
  ];

  cgpa: number | null = null;

  addSubject() {
    this.subjects.push({ name: '', grade: null, credit: null });
  }

  removeSubject(index: number) {
    this.subjects.splice(index, 1);
  }

  calculateCGPA() {
    let totalPoints = 0;
    let totalCredits = 0;

    for (let subj of this.subjects) {
      if (subj.grade !== null && subj.credit !== null) {
        totalPoints += subj.grade * subj.credit;
        totalCredits += subj.credit;
      }
    }

    this.cgpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
  }
}
