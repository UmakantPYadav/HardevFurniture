import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class ProductsComponent {
  products = [
    {
      name: 'Wooden Chair',
      desc: 'Elegant wooden chair.',
      image: 'https://via.placeholder.com/300',
    },
    {
      name: 'Sofa Set',
      desc: 'Comfortable 3-seater sofa.',
      image: 'https://via.placeholder.com/300',
    },
    {
      name: 'Dining Table',
      desc: 'Modern 6-seater dining table.',
      image: 'https://via.placeholder.com/300',
    },
  ];
}
