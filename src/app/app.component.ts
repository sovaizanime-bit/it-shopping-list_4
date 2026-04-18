import { Component } from '@angular/core';
import { ShoppingItem } from './models/shopping-item.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'IT Shopping List';

  // Режимы отображения
  viewMode: 'list' | 'cart' = 'list';

  // Категории товаров
  categories = [
    'Процессор',
    'Материнская плата',
    'Оперативная память',
    'Видеокарта',
    'Накопитель (SSD/HDD)',
    'Блок питания',
    'Корпус',
    'Охлаждение',
    'Монитор',
    'Клавиатура',
    'Мышь',
    'Другое'
  ];

  // Поля для формы
  newItemName = '';
  newItemPrice: number = 0;
  newItemImageUrl = '';
  selectedCategory = this.categories[0];
  searchQuery = '';
  currentFilter: string = 'all';

  // Данные
  items: ShoppingItem[] = [
    new ShoppingItem(1, 'AMD Ryzen 5 7600X', 'Процессор', 25990, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400'),
    new ShoppingItem(2, 'ASUS TUF GAMING B650-PLUS', 'Материнская плата', 18990, 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400'),
    new ShoppingItem(3, 'Kingston Fury Beast 32GB', 'Оперативная память', 8990, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w-400'),
    new ShoppingItem(4, 'NVIDIA GeForce RTX 4070', 'Видеокарта', 65990, 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400'),
    new ShoppingItem(5, 'Samsung 980 Pro 1TB', 'Накопитель (SSD/HDD)', 8990, 'https://images.unsplash.com/photo-1597871040916-4c8cba2b709f?w=400', true),
    new ShoppingItem(6, 'Seasonic Focus GX-750', 'Блок питания', 11990, 'https://images.unsplash.com/photo-1629654291660-3c98113a0434?w=400'),
    new ShoppingItem(7, 'NZXT H5 Flow', 'Корпус', 8990, 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400'),
    new ShoppingItem(8, 'Arctic Liquid Freezer III', 'Охлаждение', 6990, 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400'),
    new ShoppingItem(9, 'Dell S2721DGFA', 'Монитор', 32990, 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400', true)
  ];

  filteredItems: ShoppingItem[] = [...this.items];

  private lastId: number = this.items.length;

  // Метод добавления товара
  onAddItem() {
    if (this.newItemName.trim()) {
      const newItem = new ShoppingItem(
        ++this.lastId,
        this.newItemName.trim(),
        this.selectedCategory,
        this.newItemPrice,
        this.newItemImageUrl
      );
      this.items.push(newItem);
      this.applyFilters();
      this.resetForm();
    }
  }

  // Метод переключения статуса покупки
  onItemToggled(id: number) {
    const item = this.items.find(item => item.id === id);
    if (item) {
      item.isPurchased = !item.isPurchased;
      this.applyFilters();
    }
  }

  // Метод добавления/удаления из корзины
  onCartToggle(id: number) {
    const item = this.items.find(item => item.id === id);
    if (item) {
      item.inCart = !item.inCart;
      this.applyFilters();
    }
  }

  // Метод удаления товара
  onItemDeleted(id: number) {
    this.items = this.items.filter(item => item.id !== id);
    this.applyFilters();
  }

  // Метод поиска товаров
  onSearchChanged(query: string) {
    this.searchQuery = query;
    this.applyFilters();
  }

  // Метод изменения фильтра
  onFilterChanged(filter: string) {
    this.currentFilter = filter;
    this.applyFilters();
  }

  // Переключение режима просмотра
  switchView(mode: 'list' | 'cart') {
    this.viewMode = mode;
    this.applyFilters();
  }

  // Метод очистки купленных товаров
  clearCompleted() {
    this.items = this.items.filter(item => !item.isPurchased);
    this.applyFilters();
  }

  // Очистка корзины
  clearCart() {
    this.items.forEach(item => item.inCart = false);
    this.applyFilters();
  }

  // Вспомогательные методы для шаблона
  getPurchasedCount(): number {
    return this.items.filter(item => item.isPurchased).length;
  }

  getActiveCount(): number {
    return this.items.filter(item => !item.isPurchased).length;
  }

  getCartCount(): number {
    return this.items.filter(item => item.inCart).length;
  }

  getCartTotal(): number {
    return this.items
      .filter(item => item.inCart)
      .reduce((total, item) => total + item.price, 0);
  }

  getTotalCost(): number {
    return this.items.reduce((total, item) => total + item.price, 0);
  }

  hasPurchasedItems(): boolean {
    return this.items.some(item => item.isPurchased);
  }

  hasCartItems(): boolean {
    return this.items.some(item => item.inCart);
  }

  // Сброс формы
  private resetForm() {
    this.newItemName = '';
    this.newItemPrice = 0;
    this.newItemImageUrl = '';
    this.selectedCategory = this.categories[0];
  }

  // Приватный метод для применения фильтров
  private applyFilters() {
    let filtered = this.items;

    // Применяем поиск
    if (this.searchQuery) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }

    // Применяем фильтр по статусу
    switch (this.currentFilter) {
      case 'active':
        filtered = filtered.filter(item => !item.isPurchased);
        break;
      case 'purchased':
        filtered = filtered.filter(item => item.isPurchased);
        break;
      case 'cart':
        filtered = filtered.filter(item => item.inCart);
        break;
      case 'all':
      default:
        break;
    }

    // Применяем режим просмотра
    if (this.viewMode === 'cart') {
      filtered = filtered.filter(item => item.inCart);
    }

    this.filteredItems = filtered;
  }
}
