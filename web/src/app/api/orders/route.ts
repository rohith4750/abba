import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { OrderStatus, PaymentMethod, PaymentStatus } from '@prisma/client';

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: true,
        user: true,
        address: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(orders);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, totalAmount, paymentMethod, addressId, notes, items } = body;

    if (!userId || !totalAmount || !paymentMethod || !addressId || !items || items.length === 0) {
      return NextResponse.json({ error: 'Missing mandatory order details' }, { status: 400 });
    }

    const newOrder = await prisma.order.create({
      data: {
        userId,
        totalAmount,
        paymentMethod: paymentMethod as PaymentMethod,
        paymentStatus: paymentMethod === 'COD' ? PaymentStatus.PENDING : PaymentStatus.PAID,
        addressId,
        notes,
        status: OrderStatus.PENDING,
        items: {
          create: items.map((item: any) => ({
            variantId: item.variantId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            subtotal: item.subtotal,
          })),
        },
      },
      include: {
        items: true,
        address: true,
      },
    });

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
