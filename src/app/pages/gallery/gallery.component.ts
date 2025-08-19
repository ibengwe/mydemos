import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {

 images = [
    'assets/ocean.jpg',
    'assets/red-monkey.jpg',
    'assets/zanzibar.jpg',
    'assets/ocean.jpg'
  ];

  selectedImage: string = '';

  constructor(private modalService: NgbModal) {}

  openModal(content: any) {
    this.modalService.open(content, { size: 'lg', centered: true });
  }

}
