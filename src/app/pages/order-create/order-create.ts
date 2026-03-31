import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.services';

@Component({
  selector: 'app-order-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './order-create.html',
  styleUrls: ['./order-create.css'],
})
export class OrderCreateComponent {

  orderForm!: FormGroup;
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private orderService: OrderService,
    private router: Router,
  ) {
    this.orderForm = this.fb.group({
      customerName: ['', Validators.required],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      productName: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      cargoCompany: ['', Validators.required],
      trackingCode: ['', Validators.required],
      status: ['Hazırlanıyor', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.orderForm.invalid) {
      this.orderForm.markAllAsTouched();
      return;
    }

    const currentOrders = this.orderService.getOrders();
    const newId = currentOrders.length + 1;

    this.orderService.addOrder({
      id: newId,
      orderNo: `ORD-${1000 + newId}`,
      customerName: this.orderForm.value['customerName'],
      phone: this.orderForm.value['phone'],
      address: this.orderForm.value['address'],
      productName: this.orderForm.value['productName'],
      quantity: this.orderForm.value['quantity'],
      cargoCompany: this.orderForm.value['cargoCompany'],
      trackingCode: this.orderForm.value['trackingCode'],
      status: this.orderForm.value['status'],
      createdDate: new Date().toISOString().slice(0, 10)
    });

    this.successMessage = 'Sipariş başarıyla kaydedildi';

    this.orderForm.reset({
      quantity: 1,
      status: 'Hazırlanıyor'
    });
  }
}
