import { linkedSignal, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { ProductsComponent } from './components/products/products';
import { AboutComponent } from './pages/about/about';
import { ContactComponent } from './pages/contact/contact';
import { ProductList } from './components/product-list/product-list';
import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us';

export const routes: Routes = [

  {path: '', redirectTo: 'home', pathMatch: 'full'},
  { path: 'home',component: HomeComponent },
  { path: 'about', component: AboutUs },
  { path: 'contact', component: ContactUs },
  { path: 'products', component: ProductList }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}