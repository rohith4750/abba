const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database with authentic Telugu delicacies...');

  // 1. Clear existing data
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.address.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  console.log('Cleaned up existing records.');

  // 2. Create Categories
  const cat1 = await prisma.category.create({
    data: { id: 'c358f273-0000-4000-8000-000000000001', name: 'Avakaya & Pickles', slug: 'pickles', icon: '🍯', sortOrder: 1, isActive: true }
  });
  const cat2 = await prisma.category.create({
    data: { id: 'c358f273-0000-4000-8000-000000000002', name: 'Traditional Podis', slug: 'podis', icon: '🌶️', sortOrder: 2, isActive: true }
  });
  const cat3 = await prisma.category.create({
    data: { id: 'c358f273-0000-4000-8000-000000000003', name: 'Telugu Sweets', slug: 'sweets', icon: '🍭', sortOrder: 3, isActive: true }
  });
  const cat4 = await prisma.category.create({
    data: { id: 'c358f273-0000-4000-8000-000000000004', name: 'Ready To Eat', slug: 'ready-to-eat', icon: '🍛', sortOrder: 4, isActive: true }
  });
  const cat5 = await prisma.category.create({
    data: { id: 'c358f273-0000-4000-8000-000000000005', name: 'Festival Specials', slug: 'specials', icon: '✨', sortOrder: 5, isActive: true }
  });

  console.log('Categories seeded.');

  // 3. Create Products & Variants
  // Product 1: Avakaya
  const p1 = await prisma.product.create({
    data: {
      id: 'd358f273-0000-4000-8000-000000000001',
      name: 'Andhra Avakaya (ఆవకాయ పచ్చడి)',
      categoryId: cat1.id,
      description: 'Authentic Andhra Mango Pickle made with sour raw mangoes, freshly grounded mustard powder, pure cold-pressed sesame oil, and traditional spices. Prepared under pure hygienic conditions just like grandmother’s kitchen.',
      images: ['https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=600&auto=format&fit=crop&q=80'],
      ingredients: 'Raw Mango Pieces, Mustard Powder, Fenugreek Powder, Red Chili Powder, Salt, Garlic, Cold-pressed Sesame Oil.',
      isAvailable: true,
      variants: {
        create: [
          { id: '8358f273-0000-4000-8000-000000000011', weight: '250g', price: 150.00, mrp: 180.00, stock: 45, isDefault: true },
          { id: '8358f273-0000-4000-8000-000000000012', weight: '500g', price: 290.00, mrp: 350.00, stock: 30, isDefault: false },
          { id: '8358f273-0000-4000-8000-000000000013', weight: '1kg', price: 560.00, mrp: 650.00, stock: 15, isDefault: false }
        ]
      }
    }
  });

  // Product 2: Gongura
  await prisma.product.create({
    data: {
      id: 'd358f273-0000-4000-8000-000000000002',
      name: 'Gongura Pachadi (గోంగూర పచ్చడి)',
      categoryId: cat1.id,
      description: 'Traditional spicy Sorrel Leaves pickle. Tangy, spicy, and perfectly paired with piping hot steamed rice and ghee. Prepared with fresh handpicked gongura leaves.',
      images: ['https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80'],
      ingredients: 'Sorrel Leaves (Gongura), Tamarind, Red Chili, Coriander seeds, Fenugreek, Cumin, Mustard, Sesame Oil, Garlic.',
      isAvailable: true,
      variants: {
        create: [
          { id: '8358f273-0000-4000-8000-000000000021', weight: '250g', price: 130.00, mrp: 150.00, stock: 50, isDefault: true },
          { id: '8358f273-0000-4000-8000-000000000022', weight: '500g', price: 250.00, mrp: 280.00, stock: 25, isDefault: false }
        ]
      }
    }
  });

  // Product 3: Kandi Podi
  await prisma.product.create({
    data: {
      id: 'd358f273-0000-4000-8000-000000000003',
      name: 'Kandi Podi (కంది పొడి)',
      categoryId: cat2.id,
      description: 'A traditional Telugu protein-rich roasted lentil powder. Mix with hot ghee and rice for the ultimate comforting meal. Hand-roasted in small batches to preserve flavors.',
      images: ['https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&auto=format&fit=crop&q=80'],
      ingredients: 'Toor Dal, Chana Dal, Moong Dal, Cumin Seeds, Dry Red Chilies, Asafoetida (Hing), Salt.',
      isAvailable: true,
      variants: {
        create: [
          { id: '8358f273-0000-4000-8000-000000000031', weight: '250g', price: 120.00, mrp: 140.00, stock: 40, isDefault: true },
          { id: '8358f273-0000-4000-8000-000000000032', weight: '500g', price: 220.00, mrp: 260.00, stock: 20, isDefault: false }
        ]
      }
    }
  });

  // Product 4: Sambar Rice
  await prisma.product.create({
    data: {
      id: 'd358f273-0000-4000-8000-000000000004',
      name: 'Sambar Rice Combo (సాంబార్ అన్నం)',
      categoryId: cat4.id,
      description: 'Freshly prepared hot steamed rice slow-cooked with our signature spice-rich house sambar, tempered in pure ghee and mustard seeds. Served with raw mango pieces and fried papad.',
      images: ['https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80'],
      ingredients: 'Sona Masuri Rice, Toor Dal, Mixed Vegetables (Drumstick, Carrot, Pumpkin), House Sambar Powder, Pure Cow Ghee, Spices.',
      isAvailable: true,
      variants: {
        create: [
          { id: '8358f273-0000-4000-8000-000000000041', weight: 'Regular Bowl', price: 120.00, mrp: 150.00, stock: 20, isDefault: true },
          { id: '8358f273-0000-4000-8000-000000000042', weight: 'Jumbo Pack', price: 210.00, mrp: 250.00, stock: 10, isDefault: false }
        ]
      }
    }
  });

  // Product 5: Mudhapappu Avakaya Rice
  await prisma.product.create({
    data: {
      id: 'd358f273-0000-4000-8000-000000000005',
      name: 'Mudhapappu Avakaya Rice (ముద్దపప్పు ఆవకాయ అన్నం)',
      categoryId: cat4.id,
      description: 'The ultimate Telugu culinary emotion. Steamed Sona Masuri rice served with thick, creamy yellow lentil mudhapappu, spicy home-made Avakaya Mango pickle, and pure hand-churned cow ghee.',
      images: ['https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=600&auto=format&fit=crop&q=80'],
      ingredients: 'Steamed Rice, Yellow Moong/Toor Dal (Mudhapappu), Homemade Avakaya Pickle, Pure Cow Ghee, Salt.',
      isAvailable: true,
      variants: {
        create: [
          { id: '8358f273-0000-4000-8000-000000000051', weight: 'Single Serving', price: 140.00, mrp: 170.00, stock: 15, isDefault: true },
          { id: '8358f273-0000-4000-8000-000000000052', weight: 'Family Feast', price: 320.00, mrp: 380.00, stock: 8, isDefault: false }
        ]
      }
    }
  });

  // Product 6: sweets - Ariselu
  await prisma.product.create({
    data: {
      id: 'd358f273-0000-4000-8000-000000000006',
      name: 'Nethi Ariselu (నేతి అరిసెలు)',
      categoryId: cat3.id,
      description: 'Traditional festive sweet made with premium quality rice flour, pure organic jaggery, cardamoms, and fried to perfection in pure cow ghee. Soft, chewy, and nostalgic.',
      images: ['https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=600&auto=format&fit=crop&q=80'],
      ingredients: 'Raw Rice, Jaggery, Cardamom Powder, Pure Cow Ghee, Sesame Seeds.',
      isAvailable: true,
      variants: {
        create: [
          { id: '8358f273-0000-4000-8000-000000000061', weight: '250g', price: 180.00, mrp: 210.00, stock: 30, isDefault: true }
        ]
      }
    }
  });

  console.log('Products & variants seeded.');
  console.log('Database seeding successfully finished!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
