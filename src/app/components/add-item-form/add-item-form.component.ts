import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-item-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-item-form.component.html',
  styleUrls: ['./add-item-form.component.css']
})
export class AddItemFormComponent {
  @Output() itemAdded = new EventEmitter<{name: string, category: string}>();
  @Output() searchChanged = new EventEmitter<string>();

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

  newItemName = '';
  selectedCategory = this.categories[0];
  searchQuery = '';

  onAddItem() {
    if (this.newItemName.trim()) {
      this.itemAdded.emit({
        name: this.newItemName.trim(),
        category: this.selectedCategory
      });
      this.newItemName = '';
    }
  }

  onSearchChange() {
    this.searchChanged.emit(this.searchQuery.toLowerCase());
  }
}
