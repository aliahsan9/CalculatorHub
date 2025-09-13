import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog1',
  imports:[RouterModule],
  templateUrl: './blog1.component.html',
  styleUrls: ['./blog1.component.scss']
})
export class Blog1Component implements OnInit {

  constructor(private meta: Meta, private title: Title) { }

  ngOnInit(): void {
    // Page title
    this.title.setTitle('How to Calculate Your BMI Easily - Calculator Hub');

    // Meta tags
    this.meta.addTags([
      { name: 'description', content: 'Learn how to calculate your BMI easily. Step-by-step guide with examples and free BMI Calculator for accurate results.' },
      { name: 'keywords', content: 'BMI, BMI Calculator, Body Mass Index, Health, Step by Step Guide, Free Online Calculator' },
      { name: 'robots', content: 'index, follow' },
      { name: 'author', content: 'Calculator Hub' }
    ]);

    // JSON-LD structured data
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": "How to Calculate Your BMI Easily (Step-by-Step Guide)",
      "description": "Understand BMI, why it matters for health, and learn how to calculate it easily using our free BMI Calculator.",
      "author": {
        "@type": "Organization",
        "name": "Calculator Hub"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Calculator Hub",
        "logo": {
          "@type": "ImageObject",
          "url": "https://yourwebsite.com/assets/images/logo.png"
        }
      },
      "datePublished": "2025-09-12",
      "mainEntityOfPage": "https://yourwebsite.com/blog/bmi-calculator-guide"
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }
}
