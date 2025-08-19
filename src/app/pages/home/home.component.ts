import { Component } from '@angular/core';
import {  RouterLink } from '@angular/router';
import { Tour } from '../../model/tour';
import { TourService } from '../../services/tour.service';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {MatSelectModule} from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-home',
  imports: [RouterLink,CommonModule, RouterModule,MatSelectModule,FormsModule,NgbCarouselModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {


    currentYear = new Date().getFullYear();


   tours: Tour[] = [];
  topTours: Tour[] = [];
  testimonials = [
    { name: 'John Doe', message: 'Amazing experience at Jozani Forest! Highly recommend Abe Tours.' },
    { name: 'Jane Smith', message: 'Stone Town tour was unforgettable. Great guide!' },
    { name: 'Ali Mohamed', message: 'Safari Blue was the highlight of our Zanzibar trip.' },
    { name: 'khalfan Doe', message: 'Amazing experience at Jozani Forest! Highly recommend Abe Tours.' },
    { name: 'khamis Smith', message: 'Stone Town tour was unforgettable. Great guide!' },
    { name: 'juma Mohamed', message: 'Safari Blue was the highlight of our Zanzibar trip.' }
  ];



  constructor(private tourService: TourService) {}

  ngOnInit(): void {
    this.tours = this.tourService.getTours();
    this.topTours = this.tours.slice(0, 4); // only top 4 tours
  }



}
