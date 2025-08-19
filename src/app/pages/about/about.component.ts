import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, Renderer2 } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnInit {

  currentYear = new Date().getFullYear();

  // Simple static team (can later fetch from API/DB)
  team = [
    {
      name: 'Abe Abe',
      role: 'Founder & Tour Manager',
      photo: 'assets/user1.jpg',
      bio: 'Years of experience guiding guests around Zanzibar and ensuring top-quality service every day.'
    },
    {
      name: 'Rabia',
      role: 'Guest Relations',
      photo: 'assets/user2.jpg',
      bio: 'Specialist in customer service, quick communication, and client scheduling.'
    },
    {
      name: 'Hassan',
      role: 'Local Tour Guide',
      photo: 'assets/user3.jpg',
      bio: 'Expert in Stone Town history, hidden streets, and Zanzibar’s ancient stories.'
    }
  ];

  constructor(
    private title: Title,
    private meta: Meta,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private doc: Document
  ) {}

  ngOnInit(): void {
    // SEO
    this.title.setTitle('About Us | Abe Tours & Safaris – Zanzibar');
    this.meta.updateTag({
      name: 'description',
      content:
        'Abe Tours & Safaris – A Zanzibar-based tour company offering Stone Town, Jozani, Safari Blue, Prison Island & more. Learn our story, mission, values and meet the team.'
    });
    this.meta.updateTag({ name: 'og:title', content: 'About Us | Abe Tours & Safaris – Zanzibar' });
    this.meta.updateTag({
      name: 'og:description',
      content:
        'Discover Abe Tours: our history, values, and the passionate team delivering unique travel experiences in Zanzibar.'
    });
    this.meta.updateTag({ name: 'og:type', content: 'website' });

    // JSON-LD (schema markup)
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'TouristInformationCenter',
      'name': 'Abe Tours & Safaris',
      'description':
        'Tour company based in Zanzibar offering unique cultural and adventure experiences.',
      'url': 'https://www.abe-tour.com',
      'logo': 'https://www.abe-tour.com/assets/logo.png',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Zanzibar',
        'addressCountry': 'TZ'
      },
      'sameAs': [
        'https://www.facebook.com/abetours',
        'https://www.instagram.com/abetours'
      ]
    };

    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLd);
    this.renderer.appendChild(this.doc.head, script);
  }
}
