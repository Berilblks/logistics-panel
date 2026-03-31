import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../../services/order.services';
import { Order } from '../../models/order.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order-detail.html',
  styleUrl: './order-detail.css',
})
export class OrderDetailComponent implements OnInit {

  order?: Order;
  selectedStatus = '';
  updateMessage = '';

  constructor(
    private route: ActivatedRoute,
    private ordersService: OrderService
  ) { }

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.order = this.ordersService.getOrderById(id);

    if (this.order) {
      this.selectedStatus = this.order.status;
    }
  }

  updateStatus(): void {
    if (!this.order) {
      return;
    }

    this.ordersService.updateOrderStatus(
      this.order.id,
      this.selectedStatus,
    );

    this.updateMessage = 'Sipariş Durumu Güncellendi';

    setTimeout(() => {
      this.updateMessage = '';
    }, 2000);
  }
}
