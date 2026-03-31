import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Order } from '../../models/order.model';
import { OrderService } from '../../services/order.services';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements OnInit {

  orders: Order[] = [];
  recentOrders: Order[] = [];

  totalOrders = 0;
  preparingCount = 0;
  transferCount = 0;
  shippedCount = 0;
  deliveredCount = 0;

  constructor(private orderService: OrderService) { }

  ngOnInit(): void {

    this.orderService.orders$.subscribe(orders => {

      this.orders = orders;

      this.totalOrders = orders.length;
      this.preparingCount = orders.filter(o => o.status === 'Hazırlanıyor').length;
      this.transferCount = orders.filter(o => o.status === 'Transfer Merkezinde').length;
      this.shippedCount = orders.filter(o => o.status === 'Dağıtıma Çıktı').length;
      this.deliveredCount = orders.filter(o => o.status === 'Teslim Edildi').length;

      this.recentOrders = orders.slice(-5).reverse();

    });
  }
}
