import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
    import { FormsModule } from '@angular/forms'; // Import FormsModule
    import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';

import {  ActivatedRoute, RouterLink } from '@angular/router';
import { TourService } from '../../services/tour.service';
import { Tour } from '../../model/tour';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-tour-detail',
  imports: [CommonModule,FormsModule],
  templateUrl: './tour-detail.component.html',
  styleUrl: './tour-detail.component.css'
})
export class TourDetailComponent implements OnInit {


  tour?: Tour;
  booking = { name: '', email: '', phone: '', date: '', people: 1 };

  @ViewChild('mainImage') mainImage!: ElementRef<HTMLImageElement>;

  constructor(private route: ActivatedRoute, private tourService: TourService) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.tour = this.tourService.getTourBySlug(slug);
    }
  }

  shakeMainImage() {
    if (this.mainImage) {
      const imgEl = this.mainImage.nativeElement;
      imgEl.classList.add('shake');
      setTimeout(() => imgEl.classList.remove('shake'), 500);
    }
  }

  removeShake() { if (this.mainImage) { this.mainImage.nativeElement.classList.remove('shake'); } }

  setMainImage(img: string) {
    if (this.mainImage) {
      this.mainImage.nativeElement.src = img;
      this.shakeMainImage();
    }
  }

submitBooking() {
  emailjs.send('service_natkizk', 'template_zrc68ac', {
    name: this.booking.name,
    email: this.booking.email,
    phone: this.booking.phone,
    date: this.booking.date,
    people: this.booking.people,
    tour: this.tour?.title || 'Unknown Tour'
  }, 'qW4tISFJAJj8SY_R7')
  .then((result) => {
    Swal.fire({
      icon: 'success',
      title: 'Booking Sent!',
      text: 'We have received your booking request. We will contact you shortly!',
      confirmButtonColor: '#198754'
    });
    this.booking = { name: '', email: '', phone: '', date: '', people: 1 }; // reset form
  }, (error) => {
    Swal.fire({
      icon: 'error',
      title: 'Booking Failed',
      text: 'Something went wrong: ' + error.text,
      confirmButtonColor: '#d33'
    });
  });
}
     
}
