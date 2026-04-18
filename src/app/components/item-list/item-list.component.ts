import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ShoppingItem } from '../../models/shopping-item.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item-list.component.html',
  styleUrls: ['./item-list.component.css']
})
export class ItemListComponent {
  @Input() items: ShoppingItem[] = [];
  @Output() itemToggled = new EventEmitter<number>();
  @Output() itemDeleted = new EventEmitter<number>();

  onToggle(id: number) {
    this.itemToggled.emit(id);
  }

  onDelete(id: number) {
    this.itemDeleted.emit(id);
  }
}
