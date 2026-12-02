import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/type";

async function getProducts(): Promise<Product[]> {
  "use cache";
  const response = await fetch("https://api.api-store.workers.dev/api/bazardor/products");
  return response.json();
}

export default async function Home() {
  const all_Products = await getProducts();

  const priceUp: Product[] = all_Products.filter((item) => item.change.dir === 'up').sort((a, b) => b.change.pct - a.change.pct).slice(0, 6);
  const priceDown: Product[] = all_Products.filter((item) => item.change.dir === 'down').sort((a, b) => a.change.pct - b.change.pct).slice(0, 6);


  return (
    <div >
      <Hero />



      {/* আজ দাম বেড়েছে Section */}

      <div className="max-w-7xl mx-auto px-4 py-4 mb-2.5 md:mb-4 lg:mb-6">

        <h1 className="text-2xl font-bold"><span className="text-red-600 mr-1.5">▲</span>আজ দাম বেড়েছে</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">

          {priceUp.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          


        </div>

      </div>


      {/* আজ দাম কমেছে Section */}

      <div className="max-w-7xl mx-auto px-4 py-4 mb-2.5 md:mb-4 lg:mb-6">

        <h1 className="text-2xl font-bold"><span className="text-green-600 mr-1.5">▼</span>আজ দাম কমেছে</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">

          {priceDown.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          


        </div>

      </div>



      {/* সব পণ্য Section */}

      <div id="all-products" className="max-w-7xl mx-auto px-4 py-4 mb-2.5 md:mb-4 lg:mb-6 scroll-mt-4">
        <h1 className="text-2xl font-bold">সব পণ্য</h1>
        <p className="text-sm text-gray-500">মোট {all_Products.length.toLocaleString('bn-BD')}টি পণ্য দেখানো হচ্ছে</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">

          {all_Products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

        </div>
      </div>




    </div >
  );
}
