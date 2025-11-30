import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {  RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  featuredProducts = [
    {
      id: 1,
      name: 'Wooden Dining Table',
      price: 12000,
      image: 'assets/images/WoodenDiningTable.jpg'
    },
    {
      id: 2,
      name: 'Modern Sofa Set',
      price: 25000,
      image: 'assets/images/ModernSofaSet.jpg'
    },
    {
      id: 3,
      name: 'King Size Bed',
      price: 30000,
      image: 'assets/images/KingSizeBed.jpg'
    },
    {
      id: 4,
      name: 'Office Chair',
      price: 7000,
      image: 'assets/images/OfficeChair.jpg'
    }
  ];

}
