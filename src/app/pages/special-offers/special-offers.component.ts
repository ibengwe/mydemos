import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

interface Offer {
  title: string;
  description: string;
  price: number;
  image: string;
  slug: string;
}
@Component({
  selector: 'app-special-offers',
  imports: [RouterLink,CommonModule],
  templateUrl: './special-offers.component.html',
  styleUrl: './special-offers.component.css'
})
export class SpecialOffersComponent implements OnInit {

  offers: Offer[] = [
    {
      title: 'Zanzibar Spice Tour',
      description: 'Explore spice farms, local markets, and taste exotic spices.',
      price: 60,
      image: 'assets/spice-tour.jpg',
      slug: 'spice-tour'
    },
    {
      title: 'Sunset Dhow Cruise',
      description: 'Enjoy a relaxing sunset cruise with drinks and snacks.',
      price: 45,
      image: 'assets/dhow-cruise.jpg',
      slug: 'sunset-dhow-cruise'
    },
    {
      title: 'Prison Island & Snorkeling',
      description: 'Visit giant tortoises and swim in crystal clear waters.',
      price: 70,
      image: 'assets/prison-island.jpg',
      slug: 'prison-island-snorkeling'
    }
  ];

  constructor(private meta: Meta, private titleService: Title) { }

  ngOnInit(): void {
    // Set Page SEO
    this.titleService.setTitle('Special Offers | Abe Tours');
    this.meta.updateTag({ name: 'description', content: 'Check out our special offers and discounted tours in Zanzibar.' });

    // Add JSON-LD Schema Markup
    const schema = {
      "@context": "https://schema.org",
      "@type": "OfferCatalog",
      "name": "Abe Tours Special Offers",
      "itemListElement": this.offers.map(offer => ({
        "@type": "Offer",
        "name": offer.title,
        "description": offer.description,
        "price": offer.price,
        "priceCurrency": "USD",
        "url": `https://www.abe-tour.com/special-offers/${offer.slug}`,
        "image": offer.image
      }))
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
  }

}
