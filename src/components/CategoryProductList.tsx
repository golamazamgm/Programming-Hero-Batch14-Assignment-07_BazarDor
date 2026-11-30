'use client';

import { useState, useMemo } from 'react';
import { Product } from '@/type';
import ProductCard from '@/components/ProductCard';

const toBanglaNumber = (num: number | string) =>
    num.toString().replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

type SortOption = 'default' | 'price-asc' | 'price-desc';

const CategoryProductList = ({ products }: { products: Product[] }) => {
    const [sortBy, setSortBy] = useState<SortOption>('default');

    const sortedProducts = useMemo(() => {
        if (sortBy === 'default') return products;

        // Create a shallow copy before sorting so the original prop array is not mutated
        return [...products].sort((a, b) => {
            const priceA = Number(a.today);
            const priceB = Number(b.today);

            return sortBy === 'price-asc' ? priceA - priceB : priceB - priceA;
        });
    }, [products, sortBy]);

    return (
        <>
            {/* Sort Toolbar Card */}
            <div className="bg-white rounded-2xl border border-gray-200/80 px-5 py-3.5 mt-4 shadow-2xs flex items-center justify-end">
                <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500">সাজান</span>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="select select-bordered select-sm rounded-xl bg-white border-gray-300 text-gray-700 font-normal focus:outline-none focus:border-gray-500 min-w-[155px]"
                    >
                        <option value="default">ডিফল্ট</option>
                        <option value="price-asc">দাম: কম থেকে বেশি</option>
                        <option value="price-desc">দাম: বেশি থেকে কম</option>
                    </select>
                </div>
            </div>

            {/* Total Count Text */}
            <p className="text-sm text-gray-500 mt-5 mb-3">
                মোট {toBanglaNumber(sortedProducts.length)}টি পণ্য দেখানো হচ্ছে
            </p>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {sortedProducts.map((product: Product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </>
    );
};

export default CategoryProductList;