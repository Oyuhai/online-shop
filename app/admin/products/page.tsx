import { prisma } from '@/lib/prisma';
import { money } from '@/lib/format';
import { createProduct, deleteProduct } from './actions';

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({ take: 50, orderBy: { createdAt: 'desc' } });
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-4xl font-black">Admin product management</h1>
        <p className="mt-2 text-slate-500">Create products and manage the latest 50 records. Add auth before production use.</p>
      </section>
      <form action={createProduct} className="grid gap-3 rounded-3xl border bg-white p-5 md:grid-cols-2">
        <input name="name" required placeholder="Name" className="rounded-xl border px-4 py-3" />
        <input name="category" required placeholder="Category" className="rounded-xl border px-4 py-3" />
        <input name="price" required type="number" step="0.01" placeholder="Price" className="rounded-xl border px-4 py-3" />
        <input name="discountPrice" type="number" step="0.01" placeholder="Discount price" className="rounded-xl border px-4 py-3" />
        <input name="stock" required type="number" placeholder="Stock" className="rounded-xl border px-4 py-3" />
        <input name="image" placeholder="Image URL" className="rounded-xl border px-4 py-3" />
        <textarea name="description" required placeholder="Description" className="rounded-xl border px-4 py-3 md:col-span-2" />
        <button className="rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white md:col-span-2">Create product</button>
      </form>
      <div className="overflow-hidden rounded-3xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-600"><tr><th className="p-4">Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr></thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t">
                <td className="p-4 font-bold">{product.name}</td>
                <td>{product.category}</td>
                <td>{money((product.discountPrice ?? product.price).toString())}</td>
                <td>{product.stock}</td>
                <td className="pr-4 text-right"><form action={deleteProduct}><input type="hidden" name="id" value={product.id} /><button className="font-bold text-red-600">Delete</button></form></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
