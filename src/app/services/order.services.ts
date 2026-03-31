import { Injectable } from '@angular/core';
import { Order } from '../models/order.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private orders: Order[] = [
    {
      id: 1,
      orderNo: 'ORD-1001',
      customerName: 'Ahmet Yılmaz',
      phone: '055512300xx',
      address: 'İstanbul / Kadıköy',
      productName: 'Telefon Kılıfı',
      quantity: 2,
      cargoCompany: 'Aras Kargo',
      trackingCode: 'TRK1001',
      status: 'Hazırlanıyor',
      createdDate: '2026-03-10'
    },
    {
      id: 2,
      orderNo: 'ORD-1002',
      customerName: 'Ayşe Demir',
      phone: '055550606xx',
      address: 'Ankara / Çankaya',
      productName: 'Bluetooth Kulaklık',
      quantity: 1,
      cargoCompany: 'Yurtiçi Kargo',
      trackingCode: 'TRK1002',
      status: 'Transfer Merkezinde',
      createdDate: '2026-03-09'
    },
    {
      id: 3,
      orderNo: 'ORD-1003',
      customerName: 'Mehmet Kaya',
      phone: '054433385xx',
      address: 'İzmir / Bornova',
      productName: 'Laptop Çantası',
      quantity: 1,
      cargoCompany: 'MNG Kargo',
      trackingCode: 'TRK1003',
      status: 'Dağıtıma Çıktı',
      createdDate: '2026-03-08'
    },
    {
      id: 4,
      orderNo: 'ORD-1004',
      customerName: 'Zeynep Arslan',
      phone: '053312345xx',
      address: 'Bursa / Nilüfer',
      productName: 'Tablet Standı',
      quantity: 1,
      cargoCompany: 'Sürat Kargo',
      trackingCode: 'TRK1004',
      status: 'Teslim Edildi',
      createdDate: '2026-03-07',
    }
  ];

  private ordersSubject = new BehaviorSubject<Order[]>(this.orders);
  orders$ = this.ordersSubject.asObservable();

  getOrders(): Order[] {
    return this.orders;
  }

  getOrderById(id: number): Order | undefined {
    return this.orders.find(order => order.id === id);
  }

  addOrder(order: Order): void {
    this.orders.push(order);
    this.ordersSubject.next(this.orders);
  }

  deleteOrder(id: number): void {
    this.orders = this.orders.filter(order => order.id != id);
    this.ordersSubject.next(this.orders);
  }

  updateOrderStatus(id: number, newStatus: string): void {
    const order = this.orders.find(order => order.id == id);

    if (order) {
      order.status = newStatus;
      this.ordersSubject.next(this.orders);
    }
  }
}
