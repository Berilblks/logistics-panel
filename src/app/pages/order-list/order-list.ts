import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.services';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-order-list',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './order-list.html',
  styleUrl: './order-list.css'
})
export class OrderListComponent implements OnInit {
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  searchText = '';
  deleteMessage = '';
  constructor(private ordersService: OrderService) { }

  ngOnInit(): void {
    this.ordersService.orders$.subscribe(orders => {
      this.orders = orders;
      this.filteredOrders = [...orders];
    });
  }

  search(): void {
    const text = this.searchText.toLowerCase();
    this.filteredOrders = this.orders.filter(order =>
      order.customerName.toLowerCase().includes(text) ||
      order.orderNo.toLowerCase().includes(text)
    );
  }

  onSearchChange(): void {
    const text = this.searchText.trim().toLowerCase();

    this.filteredOrders = this.orders.filter(order =>
      order.customerName.toLowerCase().includes(text) ||
      order.orderNo.toLowerCase().includes(text)
    );
  }

  deleteOrder(id: number): void {

    const confirmDelete = confirm('Bu siparişi silmek istediğinize emin misiniz?');

    if (!confirmDelete) {
      return;
    }
    this.ordersService.deleteOrder(id);
    this.deleteMessage = 'Sipariş silindi';

    setTimeout(() => {
      this.deleteMessage = '';
    }, 2000);
  }

  getStatausClass(status: string): string {
    switch (status) {
      case 'Hazırlanıyor':
        return 'status-preparing';
      case 'Transfer Merkezinde':
        return 'status-transfer';
      case 'Dağıtıma Çıktı':
        return 'status-shipped';
      case 'Teslim Edildi':
        return 'status-delivered';
        default:
        return '';
    }
  }
}
