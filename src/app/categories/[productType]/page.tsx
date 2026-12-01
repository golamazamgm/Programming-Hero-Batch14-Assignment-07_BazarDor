import { Product } from '@/type';
import React, { Suspense } from 'react';
import CategoryProductList from '@/components/CategoryProductList';
import { notFound } from 'next/navigation';

interface BazarDorCategory {
    id: string;
    slug: string;
    nameBn: string;
    icon: string;
}

const toBanglaNumber = (num: number | string) =>
    num.toString().replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

const getProductType = async (productType: string): Promise<Product[] | null> => {
    'use cache';
    const res = await fetch(`https://api.api-store.workers.dev/api/bazardor/products?category=${productType}`);
    if (!res.ok) return null;
    return res.json();
};

const getCategoryInfo = async (productType: string): Promise<BazarDorCategory | null> => {
    'use cache';
    const res = await fetch(`https://api.api-store.workers.dev/api/bazardor/categories/${productType}`);
    if (!res.ok) return null;
    return res.json();
};

const CategoryContent = async ({ params }: { params: Promise<{ productType: string }> }) => {
    const { productType } = await params;
    const decodedCategory = decodeURIComponent(productType);

    const [products, categoryInfo] = await Promise.all([
        getProductType(productType),
        getCategoryInfo(productType),
    ]);

    if(!products || !categoryInfo) {
        notFound();
    }

    const categoryName = categoryInfo?.nameBn || decodedCategory;
    const categoryIcon = categoryInfo?.icon || '🛒';

    return (
        <div className="max-w-7xl mx-auto px-4 py-4">
            {/* Category Header Card */}
            <div className="bg-white rounded-2xl border border-gray-200/80 px-6 py-5 sm:px-8 sm:py-6 shadow-2xs flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center text-4xl shrink-0">
                    {categoryIcon}
                </div>
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        {categoryName}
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

const ProductOneCategoryPage = ({ params }: { params: Promise<{ productType: string }> }) => {
    return (
        <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-12 text-center text-gray-500">Loading...</div>}>
            <CategoryContent params={params} />
        </Suspense>
    );
};

export default ProductOneCategoryPage;