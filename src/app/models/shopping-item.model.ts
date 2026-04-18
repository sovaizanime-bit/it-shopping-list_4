export class ShoppingItem {
  constructor(
    public id: number,
    public name: string,
    public category: string,
    public price: number = 0,
    public imageUrl: string = '',
    public isPurchased: boolean = false,
    public inCart: boolean = false
  ) {}
}
