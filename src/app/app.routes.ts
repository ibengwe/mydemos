import { Routes } from '@angular/router';
import { MainlayoutComponent } from './pages/mainlayout/mainlayout.component';
import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/signup/signup.component';
import { ContactComponent } from './pages/contact/contact.component';
import { JozaniComponent } from './pages/jozani/jozani.component';
import { StonetownComponent } from './pages/stonetown/stonetown.component';
import { HomeComponent } from './pages/home/home.component';
import { ToursComponent } from './pages/tours/tours.component';
import { TourDetailComponent } from './pages/tour-detail/tour-detail.component';
import { FAQComponent } from './pages/faq/faq.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { BlogTravelComponent } from './pages/blog-travel/blog-travel.component';
import { BlogDetailComponent } from './pages/blog-detail/blog-detail.component';
import { SpecialOffersComponent } from './pages/special-offers/special-offers.component';
import { AboutComponent } from './pages/about/about.component';

export const routes: Routes = [


  {
    path: '',
    component: MainlayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' }, // default route
      { path: 'home', component: HomeComponent },        // you can replace Signup with a real HomeComponent later
      { path: 'signup', component: SignupComponent },
      { path: 'contact', component: ContactComponent },
      { path: 'jozani', component: JozaniComponent },
      { path: 'stonetown', component: StonetownComponent },
      { path: 'faq', component: FAQComponent },
      { path: 'gallery', component: GalleryComponent },
      { path: 'blog', component: BlogTravelComponent },
      { path: 'blog/:slug', component: BlogDetailComponent },
      { path: 'offer', component: SpecialOffersComponent },
      { path: 'about', component: AboutComponent } ,


      { path: 'tours', component: ToursComponent },
      { path: 'tours/:slug', component: TourDetailComponent },


    ]
  },
  { path: 'login', component: LoginComponent }

];
