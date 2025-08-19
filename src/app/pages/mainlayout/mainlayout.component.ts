import { Component } from '@angular/core';
import {  RouterLink, RouterOutlet } from '@angular/router';
import { Tour } from '../../model/tour';
import { TourService } from '../../services/tour.service';


@Component({
  selector: 'app-mainlayout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './mainlayout.component.html',
  styleUrl: './mainlayout.component.css'
})
export class MainlayoutComponent {
  currentYear: number = new Date().getFullYear();

   topTours: Tour[] = [];

    constructor(private tourService: TourService) {
      // Grab only top 4 tours
      this.topTours = this.tourService.getTours().slice(0, 4);
    }


}
