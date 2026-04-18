import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ShoppingItem } from '../../models/shopping-item.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stats-filters',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats-filters.component.html',
  styleUrls: ['./stats-filters.component.css']
})
export class StatsFiltersComponent {
  @Input() items: ShoppingItem[] = [];
  @Output() filterChanged = new EventEmitter<string>();

  currentFilter: string = 'all';

  get total() { return this.items.length; }
  get purchased() { return this.items.filter(item => item.isPurchased).length; }
  get active() { return this.total - this.purchased; }

  onFilterChange(filter: string) {
    this.currentFilter = filter;
    this.filterChanged.emit(filter);
  }
}
