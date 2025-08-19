import { Component, OnInit } from '@angular/core';
import { FaqService } from '../../services/faq.service';

@Component({
  selector: 'app-faq',
  imports: [],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.css'
})
export class FAQComponent  implements OnInit{

  constructor(private seoService: FaqService) {}

  ngOnInit(): void {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is included in a Zanzibar tour package?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most packages include hotel pick-up, a professional guide, entrance fees, and bottled water. Some may also include lunch."
          }
        },
        {
          "@type": "Question",
          "name": "Are Zanzibar tours safe?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, Zanzibar is generally very safe for tourists. Our guides ensure a secure and enjoyable experience at all times."
          }
        },
        {
          "@type": "Question",
          "name": "How much does a typical Zanzibar tour cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Prices vary depending on the activity. Spice tours start around $20–$30, while full-day excursions like Safari Blue cost around $50–$70 per person."
          }
        },
        {
          "@type": "Question",
          "name": "Can tours be customized?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we can tailor tours to your preferences, including private tours, group tours, or family-friendly itineraries."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need to book tours in advance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We recommend booking in advance, especially during peak season (June–September and December–January) to secure availability."
          }
        }
      ]
    };

    this.seoService.setJsonLd(faqSchema);
  }


}
