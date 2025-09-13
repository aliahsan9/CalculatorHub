import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-all-blogs',
  imports:[RouterModule,CommonModule],
  templateUrl: './all-blogs.component.html',
  styleUrls: ['./all-blogs.component.scss']
})
export class AllBlogsComponent {
  blogs = [
    {
      title: 'How to Calculate Your BMI Easily (Step-by-Step Guide)',
      excerpt: 'Understand BMI, why it matters for health, and learn how to calculate it easily using our free BMI Calculator.',
      thumbnail: 'assets/images/bmi.png',
      link: '/blog1'
    },
    {
      title: 'Top 5 Free Online CGPA Calculators for Students',
      excerpt: 'Confused about your grades? Here’s a list of the best CGPA calculators, including our own simple & accurate tool.',
      thumbnail: 'assets/images/cgpa.png',
      link: '/blog2'
    },
    {
      title: 'Simple Loan Calculator: How to Know Your Monthly Payments',
      excerpt: 'Loans made easy! Learn how EMI works, how interest is calculated, and use our Loan Calculator for quick results.',
      thumbnail: 'assets/images/loan.png',
      link: '/blog3'
    },
    {
      title: 'Age Calculator: Find Your Exact Age in Seconds',
      excerpt: 'Stop guessing your age in years, months, and days. Discover how our Age Calculator makes it simple.',
      thumbnail: 'assets/images/age.png',
      link: '/blog4'
    },
    {
      title: 'Percentage Calculator: Quick Tips for Students & Professionals',
      excerpt: 'Percentages don’t have to be confusing. Learn formulas, shortcuts, and use our Percentage Calculator instantly.',
      thumbnail: 'assets/images/percentage.jpg',
      link: '/blog5'
    },
    {
      title: 'Why Online Calculators Save You Time in Daily Life',
      excerpt: 'From students to professionals, calculators boost productivity. See why online tools are a must-have.',
      thumbnail: 'assets/images/online.jpg',
      link: '/blog6'
    },
    {
      title: 'How to Calculate GPA vs CGPA: What’s the Difference?',
      excerpt: 'Clear the confusion! Learn the difference between GPA and CGPA and how each is calculated.',
      thumbnail: 'assets/images/cgpa.png',
      link: '/blog7'
    },
    {
      title: 'The Future of Online Calculators with AI',
      excerpt: 'AI is changing the world — even calculators! Discover how artificial intelligence will shape the future of tools.',
      thumbnail: 'assets/images/ai.jpg',
      link: '/blog8'
    }
  ];
}
