import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  imports:[CommonModule,RouterModule,FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  name: string = '';
  email: string = '';
  message: string = '';
  successMessage: string = '';
  errorMessage: string = '';

  sendEmail() {
    if (!this.name || !this.email || !this.message) {
      this.errorMessage = 'Please fill all fields!';
      return;
    }

    const templateParams = {
      from_name: this.name,
      from_email: this.email,
      message: this.message
    };

    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams, 'YOUR_USER_ID')
      .then(() => {
        this.successMessage = 'Message sent successfully!';
        this.errorMessage = '';
        this.name = '';
        this.email = '';
        this.message = '';
      }, (err) => {
        this.errorMessage = 'Failed to send message. Please try again!';
        console.error(err);
      });
  }
}
