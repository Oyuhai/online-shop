import { PrismaClient } from '../node_modules/.prisma/client';

const prisma = new PrismaClient();

const categories = ['VPS Hosting', 'Cloud Servers', 'Domains', 'SSL', 'Storage', 'Email', 'CDN', 'Security'];
const adjectives = ['Turbo', 'Prime', 'Elastic', 'Ultra', 'Nano', 'Pro', 'Edge', 'Global', 'Secure', 'Managed'];
const nouns = ['Node', 'Cluster', 'Box', 'Shield', 'Vault', 'Stack', 'Zone', 'Mail', 'Cache', 'Compute'];

function slugify(input: string) {
  return input.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();

  const products = Array.from({ length: 500 }, (_, i) => {
    const category = categories[i % categories.length];
    const name = `${adjectives[i % adjectives.length]} ${nouns[(i * 7) % nouns.length]} ${i + 1}`;
    const price = Number((9 + (i % 80) * 2.75 + (i % 7) * 0.49).toFixed(2));
    const hasDiscount = i % 4 === 0;
    return {
      name,
      slug: `${slugify(name)}-${i + 1}`,
      description: `${name} is a demo ${category.toLowerCase()} product generated for hosting performance tests. It includes realistic catalog text, stock, pricing, and images.`,
      price,
      discountPrice: hasDiscount ? Number((price * 0.82).toFixed(2)) : null,
      stock: 3 + (i % 90),
      category,
      featured: i < 12,
      images: [
        `https://placehold.co/900x700/png?text=${encodeURIComponent(name)}`,
        `https://placehold.co/900x700/png?text=${encodeURIComponent(category)}`
      ]
    };
  });

  await prisma.product.createMany({ data: products });
  console.log(`Seeded ${products.length} products`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
