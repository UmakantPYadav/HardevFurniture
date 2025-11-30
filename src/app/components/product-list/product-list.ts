import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {

   products: Product[] = [
    {
      id: 1,
      name: 'Wooden Dining Table',
      price: 12000,
      description: 'Solid wood 6-seater dining table with a smooth finish.',
      image: 'assets/images/WoodenDiningTable.jpg',
      category: 'Dining'
    },
   
    {
      id: 2,
      name: 'Modern Sofa Set',
      price: 25000,
      description: '3+2+1 seater stylish fabric sofa set for living room.',
      image: 'assets/images/ModernSofaSet.jpg',
      category: 'Living Room'
    },
    {
      id: 3,
      name: 'King Size Bed',
      price: 30000,
      description: 'Elegant king size bed with storage space and headboard.',
      image: 'assets/images/KingSizeBed.jpg',
      category: 'Bedroom'
    },
    {
      id: 4,
      name: 'Office Chair',
      price: 7000,
      description: 'Ergonomic office chair with lumbar support and wheels.',
      image: 'assets/images/OfficeChair.jpg',
      category: 'Office'
    },
    {
      id: 5,
      name: 'TV Unit',
      price: 9000,
      description: 'Stylish TV cabinet with storage shelves and drawers.',
      image: 'assets/images/TVUnit.jpg',
      category: 'Living Room'
    },
    {
      id: 6,
      name: 'Bookshelf',
      price: 5500,
      description: 'Tall wooden bookshelf for storing books and decor.',
      image: 'assets/images/Bookshelf.jpg',
      category: 'Study'
    },
    {
      id: 7,
      name: 'Recliner Chair',
      price: 15000,
      description: 'Luxury recliner chair with adjustable backrest.',
      image: 'assets/images/ReclinerChair.jpg',
      category: 'Living Room'
    },
    {
      id: 8,
      name: 'Wardrobe',
      price: 18000,
      description: '3-door wardrobe with mirror and ample storage space.',
      image: 'assets/images/Wardrobe.jpg',
      category: 'Bedroom'
    },
    {
      id: 9,
      name: 'Coffee Table',
      price: 4500,
      description: 'Compact center table for living room with glass top.',
      image: 'assets/images/CoffeeTable.jpg',
      category: 'Living Room'
    },
    {
      id: 10,
      name: 'Study Table',
      price: 6000,
      description: 'Minimalist wooden study table with drawers.',
      image: 'assets/images/StudyTable.jpg',
      category: 'Study'
    },
    {
      id: 11,
      name: 'Single Bed',
      price: 12000,
      description: 'Simple single bed perfect for kids or guests.',
      image: 'assets/images/SingleBed.jpg',
      category: 'Bedroom'
    },
    {
      id: 12,
      name: 'Rocking Chair',
      price: 8000,
      description: 'Classic wooden rocking chair for balcony or living room.',
      image: 'assets/images/RockingChair.jpg',
      category: 'Living Room'
    },
    {
      id: 13,
      name: 'Kitchen Cabinet',
      price: 22000,
      description: 'Modular kitchen cabinet with drawers and top shelves.',
      image: 'assets/images/KitchenCabinet.jpg',
      category: 'Kitchen'
    },
    {
      id: 14,
      name: 'Shoe Rack',
      price: 4000,
      description: 'Compact wooden shoe rack with multiple compartments.',
      image: 'assets/images/ShoeRack.jpg',
      category: 'Entryway'
    },
    {
      id: 15,
      name: 'Side Table',
      price: 2500,
      description: 'Small bedside or sofa side table for multipurpose use.',
      image: 'assets/images/SideTable.jpg',
      category: 'Bedroom'
    }
  ];

}
