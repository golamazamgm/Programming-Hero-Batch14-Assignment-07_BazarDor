import { Product } from '@/type';
import React from 'react';
import CategoryProductList from '@/components/CategoryProductList';

const categoryIcons: Record<string, string> = {
    চাল: '🍚',
    ডাল: '🫘',
    তেল: '🫙',
    সবজি: '🥬',
    মাছ: '🐟',
    মাংস: '🍗',
    'ডিম-দুধ': '🥛',
    মসলা: '🌶️',
};

const toBanglaNumber = (num: number | string) =>
    num.toString().replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

const getProductType = async (productType: string) => {
    'use cache';
    const res = await fetch(`https://api.api-store.workers.dev/api/bazardor/products?category=${productType}`);
    return res.json();
};

const ProductOneCategoryPage = async ({ params }: { params: Promise<{ productType: string }> }) => {
    const { productType } = await params;
    const decodedCategory = decodeURIComponent(productType);

    const products: Product[] = await getProductType(productType);
    const categoryIcon = categoryIcons[decodedCategory] || '🛒';

    return (
        <div className="max-w-7xl mx-auto px-4 py-4">
            {/* Category Header Card */}
            <div className="bg-white rounded-2xl border border-gray-200/80 px-6 py-5 sm:px-8 sm:py-6 shadow-2xs flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center text-4xl shrink-0">
                    {categoryIcon}
                </div>
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        {decodedCategory}
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        {toBanglaNumber(products.length)}টি পণ্যের আজকের দাম ও পরিবর্তন
                    </p>
                </div>
            </div>

            {/* Interactive Sort & Product Grid */}
            <CategoryProductList products={products} />
        </div>
    );
};

export default ProductOneCategoryPage;