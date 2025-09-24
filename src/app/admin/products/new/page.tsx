import { ProductForm } from '@/components/admin/ProductForm';

export default function NewProductPage() {
  return (
    <div>
        <h1 className="text-2xl font-bold font-headline mb-6">Add New Product</h1>
        <ProductForm />
    </div>
  );
}
