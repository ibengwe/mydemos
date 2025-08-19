import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';


interface BlogPost {
  id: number;
  title: string;
  snippet: string;
  image: string;
  slug: string;
  date: string;
}
@Component({
  selector: 'app-blog-travel',
  imports: [RouterLink,CommonModule],
  templateUrl: './blog-travel.component.html',
  styleUrl: './blog-travel.component.css'
})


export class BlogTravelComponent  {

  

posts: BlogPost[] = [];

  constructor() {}

  ngOnInit(): void {
    // Hapa unaweza replace na API call
    this.posts = [
      {
        id: 1,
        title: 'Top 10 Zanzibar Beaches You Must Visit',
        snippet: 'Explore the most breathtaking beaches in Zanzibar for sun, sand, and adventure...',
        image: 'assets/zanzibar.jpg',
        slug: 'top-10-zanzibar-beaches',
        date: '2025-08-18'
      },
      {
        id: 2,
        title: 'Cultural Experiences in Stone Town',
        snippet: 'Discover the rich culture, history, and hidden gems of Stone Town, Zanzibar...',
        image: 'assets/zanzibar.jpg',
        slug: 'cultural-experiences-stone-town',
        date: '2025-08-15'
      },
      {
        id: 3,
        title: 'Safari Blue: A Must-Do Adventure',
        snippet: 'Experience the famous Safari Blue tour, snorkel, BBQ, and dolphin spotting...',
        image: 'assets/zanzibar.jpg',
        slug: 'safari-blue-adventure',
        date: '2025-08-10'
      },
      {
        id: 4,
        title: 'Zanzibar Spice Farms Guide',
        snippet: 'Learn how to explore Zanzibar’s spice farms and enjoy the aromatic journey...',
        image: 'assets/zanzibar.jpg',
        slug: 'zanzibar-spice-farms',
        date: '2025-08-05'
      }
    ];
  }
}