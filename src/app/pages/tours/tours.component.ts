import { Component } from '@angular/core';
import {  RouterLink, RouterModule, } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Tour } from '../../model/tour';
import { TourService } from '../../services/tour.service';

@Component({
  selector: 'app-tours',
  imports: [RouterLink,CommonModule,RouterModule],
  templateUrl: './tours.component.html',
  styleUrl: './tours.component.css'
})
export class ToursComponent {

  // tours = [
  //   {
  //     title: 'Stone Town Tour',
  //     shortDescription: 'Discover the historic alleys, spice markets, and hidden gems of UNESCO’s Stone Town.',
  //     image: 'assets/red-monkey.jpg',
  //     link: '/stonetown'
  //   },
  //   {
  //     title: 'Jozani Forest',
  //     shortDescription: 'Walk among rare Red Colobus Monkeys and experience Zanzibar’s lush natural beauty.',
  //     image: 'assets/red-monkey.jpg',
  //     link: '/jozani'
  //   },
  //   {
  //     title: 'Safari Blue',
  //     shortDescription: 'Sail, snorkel, and enjoy a seafood BBQ on a sandbank in the Indian Ocean.',
  //     image: 'assets/red-monkey.jpg',
  //     link: '/safariblue'
  //   },
  //   {
  //     title: 'Prison Island',
  //     shortDescription: 'Meet giant tortoises and discover the rich history of Changuu Island.',
  //     image: 'assets/red-monkey.jpg',
  //     link: '/prisonisland'
  //   },
  //   {
  //     title: 'Spice Farm Tour',
  //     shortDescription: 'Smell, taste, and explore the world-famous Zanzibar spices at a local farm.',
  //     image: 'assets/red-monkey.jpg',
  //     link: '/spicefarm'
  //   },
  //   {
  //     title: 'Mnemba Atoll Snorkeling',
  //     shortDescription: 'Dive into the clear blue waters and see colorful fish and corals.',
  //     image: 'assets/red-monkey.jpg',
  //     link: '/mnemba'
  //   }
  //   // 👉 You can keep adding all your tours here
  // ];


  tours: Tour[];

  constructor(private tourService: TourService) {
    this.tours = this.tourService.getTours();
  }

}
