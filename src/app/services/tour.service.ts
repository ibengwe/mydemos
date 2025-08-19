import { Injectable } from '@angular/core';
import { Tour } from '../model/tour';

@Injectable({
  providedIn: 'root'
})
export class TourService {

  constructor() { }


  private tours: Tour[] = [
    {
      id: 1,
      slug: 'stone-town',
      title: 'Stone Town Tour',
      description: 'Discover Zanzibar’s UNESCO World Heritage city with narrow streets, spice markets, and cultural heritage.',
      price: 50,
      images: ['assets/zanzibar.jpg', 'assets/zanzibar.jpg']
    },
    {
      id: 2,
      slug: 'jozani-forest',
      title: 'Jozani Forest',
      description: 'Home of the rare Red Colobus Monkeys, mangrove boardwalks, and lush greenery in Zanzibar.',
      price: 40,
      images: ['assets/zanzibar.jpg', 'assets/zanzibar.jpg', 'assets/zanzibar.jpg','assets/zanzibar.jpg','assets/zanzibar.jpg','assets/zanzibar.jpg']
    },
    {
      id: 3,
      slug: 'safari-blue',
      title: 'Safari Blue',
      description: 'Full-day sailing experience with snorkeling, seafood BBQ, and dolphin spotting.',
      price: 70,
      images: ['assets/zanzibar.jpg', 'assets/zanzibar.jpg']
    },
    {
      id: 4,
      slug: 'safari-blue',
      title: 'Safari Blue',
      description: 'Full-day sailing experience with snorkeling, seafood BBQ, and dolphin spotting.',
      price: 70,
      images: ['assets/zanzibar.jpg', 'assets/zanzibar.jpg']
    },
    {
      id: 5,
      slug: 'safari-blue',
      title: 'Safari Blue',
      description: 'Full-day sailing experience with snorkeling, seafood BBQ, and dolphin spotting.',
      price: 70,
      images: ['assets/zanzibar.jpg', 'assets/zanzibar.jpg']
    },
     {
      id: 6,
      slug: 'safari-blue',
      title: 'Safari Blue',
      description: 'Full-day sailing experience with snorkeling, seafood BBQ, and dolphin spotting.',
      price: 70,
      images: ['assets/zanzibar.jpg', 'assets/zanzibar.jpg']
    },
    {
      id: 7,
      slug: 'prison-island-snorkeling',
      title: 'SPrison island',
      description: 'Full-day sailing experience with snorkeling, seafood BBQ, and dolphin spotting.',
      price: 70,
      images: ['assets/zanzibar.jpg', 'assets/zanzibar.jpg']
    },
    {
      id: 8,
      slug: 'spice-tour',
      title: 'spice-tour',
      description: 'Full-day sailing experience with snorkeling, seafood BBQ, and dolphin spotting.',
      price: 70,
      images: ['assets/zanzibar.jpg', 'assets/zanzibar.jpg']
    },
    {
      id: 9,
      slug: 'sunset-dhow-cruise',
      title: 'sunset-dhow-cruise',
      description: 'Full-day sailing experience with snorkeling, seafood BBQ, and dolphin spotting.',
      price: 70,
      images: ['assets/zanzibar.jpg', 'assets/zanzibar.jpg']
    }
  ];

  getTours(): Tour[] {
    return this.tours;
  }

  getTourBySlug(slug: string): Tour | undefined {
    return this.tours.find(t => t.slug === slug);
  }

  
}
