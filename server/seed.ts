import { storage } from "./storage";
import { type InsertProduct } from "@shared/schema";

export async function seedProducts() {
  try {
    // Check if Auto-Tite product already exists
    const existingProduct = await storage.getProductBySku('AUTO-TITE-PRO-001');
    
    if (existingProduct) {
      console.log('Auto-Tite product already exists in database');
      return existingProduct;
    }

    // Create the Auto-Tite product
    const autoTiteProduct: InsertProduct = {
      sku: 'AUTO-TITE-PRO-001',
      name: 'Auto-Tite Professional Tool',
      description: 'Patented professional-grade Auto-Tite tool for precision tightening applications. Features micro-adjustment capabilities and industrial-grade construction for demanding applications.',
      price: '199.00',
      imageUrl: '/product-image.jpg', // This would be the actual product image URL
      category: 'tools',
      status: 'active',
      
      // Inventory settings
      stockQuantity: 500, // Start with good stock level
      reservedQuantity: 0,
      lowStockThreshold: 50,
      reorderPoint: 25,
      
      // Product specifications
      weight: '2.5', // 2.5 pounds
      dimensions: {
        length: 8.5,
        width: 3.2,
        height: 1.8
      },
      tags: ['professional', 'patented', 'precision', 'industrial', 'tools', 'auto-tite']
    };

    const product = await storage.createProduct(autoTiteProduct);
    console.log('Auto-Tite product created successfully:', product.id);
    
    // Create initial inventory movement record
    await storage.createInventoryMovement({
      productId: product.id,
      movementType: 'purchase',
      quantity: 500,
      reason: 'Initial stock',
      stockAfter: 500,
      reservedAfter: 0,
      createdBy: 'seed-script'
    });

    console.log('Initial inventory movement recorded');
    return product;
  } catch (error) {
    console.error('Error seeding products:', error);
    throw error;
  }
}

// Run seed if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedProducts()
    .then(() => {
      console.log('Seed completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seed failed:', error);
      process.exit(1);
    });
}