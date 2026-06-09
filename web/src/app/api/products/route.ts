import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

// GET /api/products - List products (with optional category or search filters)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('category');
    const search = searchParams.get('search');

    const where: any = { isAvailable: true };
    if (categoryId) {
      where.categoryId = categoryId;
    }
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        variants: true,
        reviews: {
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(products);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/products - Create a new product (Kitchen Panel / Admin action)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, categoryId, description, images, ingredients, price, weight } = body;

    if (!name || !categoryId || !price || !weight) {
      return NextResponse.json({ error: 'Missing mandatory fields' }, { status: 400 });
    }

    const priceNum = parseFloat(price);

    // Create product and its default variant inside a transaction
    const newProduct = await prisma.product.create({
      data: {
        name,
        categoryId,
        description: description || 'Delicious freshly prepared homemade food.',
        images: images && images.length > 0 ? images : ['https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80'],
        ingredients: ingredients || 'Traditional spices, Rice, Lentils, Oil.',
        isAvailable: true,
        variants: {
          create: [
            {
              weight,
              price: priceNum,
              mrp: priceNum + 30.00, // mock market retail price
              stock: 50,
              isDefault: true,
            },
          ],
        },
      },
      include: {
        variants: true,
        reviews: true,
      },
    });

    return NextResponse.json(newProduct, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
