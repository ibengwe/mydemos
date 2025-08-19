import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

interface BlogPost {
  id: number;
  title: string;
  snippet: string;
  content: string;
  image: string;
  slug: string;
  date: string;
}

@Component({
  selector: 'app-blog-detail',
  imports: [CommonModule],
  templateUrl: './blog-detail.component.html',
  styleUrl: './blog-detail.component.css'
})
export class BlogDetailComponent implements OnInit{

  blog?: BlogPost;

  posts: BlogPost[] = [
    {
      id: 1,
      title: 'Top 10 Zanzibar Beaches You Must Visit',
      snippet: 'Explore the most breathtaking beaches in Zanzibar...',
      content: `Full content about Zanzibar beaches with details, tips, and beautiful pictures...`,
      image: 'assets/ocean.jpg',
      slug: 'top-10-zanzibar-beaches',
      date: '2025-08-18'
    },
    {
      id: 2,
      title: 'Cultural Experiences in Stone Town',
      snippet: 'Discover the rich culture, history, and hidden gems of Stone Town...',
      content: `Full article about cultural experiences in Stone Town with travel tips...`,
      image: 'assets/red-monkey.jpg',
      slug: 'cultural-experiences-stone-town',
      date: '2025-08-15'
    },
    {
      id: 3,
      title: 'Safari Blue: A Must-Do Adventure',
      snippet: 'Experience the famous Safari Blue tour, snorkel, BBQ, and dolphin spotting...',
      content: `Full guide to Safari Blue with snorkeling info, dolphin spotting tips, and BBQ ideas...`,
      image: 'assets/zanzibar.jpg',
      slug: 'safari-blue-adventure',
      date: '2025-08-10'
    },
    {
      id: 4,
      title: 'Zanzibar Spice Farms Guide',
      snippet: 'Learn how to explore Zanzibar’s spice farms and enjoy the aromatic journey...',
      content: `Full article explaining spice farms, tours, what to expect, and photography tips...`,
      image: 'assets/zanzibar.jpg',
      slug: 'zanzibar-spice-farms',
      date: '2025-08-05'
    }
  ];

  constructor(private route: ActivatedRoute, private meta: Meta, private titleService: Title) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.blog = this.posts.find(p => p.slug === slug);

      if (this.blog) {
        // Dynamic SEO
        this.titleService.setTitle(`${this.blog.title} | Abe Tours Blog`);
        this.meta.updateTag({ name: 'description', content: this.blog.snippet });
        this.meta.updateTag({ property: 'og:title', content: this.blog.title });
        this.meta.updateTag({ property: 'og:description', content: this.blog.snippet });
        this.meta.updateTag({ property: 'og:image', content: this.blog.image });
      }
    }
  }

}
