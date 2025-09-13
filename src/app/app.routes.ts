import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { BmiComponent } from './components/bmi/bmi.component';
import { AgeComponent } from './components/age/age.component';
import { LoanComponent } from './components/loan/loan.component';
import { ConverterComponent } from './components/converter/converter.component';
import { CgpaComponent } from './components/cgpa/cgpa.component';
import { AboutComponent } from './components/about/about.component';
import { PrivacyComponent } from './components/privacy/privacy.component';
import { ContactComponent } from './components/contact/contact.component';
import { Blog1Component } from './components/blogs/blog1/blog1.component';
import { Blog2Component } from './components/blogs/blog2/blog2.component';
import { Blog3Component } from './components/blogs/blog3/blog3.component';
import { Blog4Component } from './components/blogs/blog4/blog4.component';
import { Blog5Component } from './components/blogs/blog5/blog5.component';
import { Blog6Component } from './components/blogs/blog6/blog6.component';
import { Blog7Component } from './components/blogs/blog7/blog7.component';
import { Blog8Component } from './components/blogs/blog8/blog8.component';
import { AllBlogsComponent } from './components/blogs/all-blogs/all-blogs.component';

export const routes: Routes = [
    
{ path: '', component: HomeComponent },
{ path: 'about', component: AboutComponent },
{ path: 'contact', component: ContactComponent },
{ path: 'privacy', component: PrivacyComponent },
{ path: 'bmi', component: BmiComponent },
{ path: 'age', component: AgeComponent },
{ path: 'loan', component: LoanComponent },
{ path: 'converter', component: ConverterComponent },
{ path: 'cgpa', component: CgpaComponent },

//Blogs paths
{ path: 'blogs', component: AllBlogsComponent },
{ path: 'blog1', component: Blog1Component },
{ path: 'blog2', component: Blog2Component },
{ path: 'blog3', component: Blog3Component },
{ path: 'blog4', component: Blog4Component },
{ path: 'blog5', component: Blog5Component },
{ path: 'blog6', component: Blog6Component },
{ path: 'blog7', component: Blog7Component },
{ path: 'blog8', component: Blog8Component },

{ path: '**', redirectTo: '' }
];
