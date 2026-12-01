import { notFound } from 'next/navigation';
import { Product } from '@/type';
import Link from 'next/link';
import React, { Suspense } from 'react';

const unitLabelMap: Record<string, string> = {
    kg: 'কেজি',
    liter: 'লিটার',
    litre: 'লিটার',
    dozen: 'ডজন',
    piece: 'পিস',
    hali: 'হালি',
};

const toBanglaNumber = (num: number | string) =>
    num.toString().replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

const formatPrice = (value: number) =>
    Number.isInteger(value) ? value.toString() : value.toFixed(2);

const getSingleProduct = async (productId: string): Promise<Product | null> => {
    'use cache';
    const res = await fetch(`https://api.api-store.workers.dev/api/bazardor/products/${productId}`);
    if (!res.ok) return null;
    return res.json();
};

const SingleProductContent = async ({ params }: { params: Promise<{ singleProduct: string }> }) => {
    const { singleProduct } = await params;
    const product = await getSingleProduct(singleProduct);

    if (!product || !product.id) {
        notFound();
    }

    const categoryName = product.categoryNameBn || product.category || '';
    const categorySlug = product.category || encodeURIComponent(categoryName);
    const categoryIcon = product.image || product.categoryIcon || '🛒';

    const unitLabel = unitLabelMap[product.unit?.toLowerCase()] || product.unit || 'কেজি';
    const unit = `প্রতি ${unitLabel}`;
    const todayPrice = Number(product.today ?? 0);
    const yesterdayPrice = Number(product.yesterday ?? todayPrice);
    const changeDir = product.change?.dir ?? 'flat';
    const changePct = Number(product.change?.pct ?? 0);
    const isUp = changeDir === 'up';
    const isDown = changeDir === 'down';

    const priceDiff = Math.abs(todayPrice - yesterdayPrice);

    const markets = product.markets || [];

    const minPrice = markets.length
        ? Math.min(...markets.map((m) => Number(m.min)))
        : todayPrice;

    const maxPrice = markets.length
        ? Math.max(...markets.map((m) => Number(m.max)))
        : todayPrice;

    const avgPrice = markets.length
        ? Math.round(
            markets.reduce((acc, m) => acc + (Number(m.min) + Number(m.max)) / 2, 0) /
            markets.length
        )
        : todayPrice;

    return (
        <div className="max-w-7xl mx-auto px-4 py-4">
            {/* Top-Left Breadcrumb */}
            <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-4"
            >
                <Link href="/" className="hover:text-gray-900 transition-colors">
                    হোম
                </Link>
                <span className="text-gray-400">›</span>
                <Link
                    href={`/categories/${categorySlug}`}
                    className="hover:text-gray-900 transition-colors"
                >
                    {categoryName}
                </Link>
                <span className="text-gray-400">›</span>
                <span className="text-gray-700 font-medium">{product.nameBn}</span>
            </nav>

            {/* Product Hero Card */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gray-100/80 flex items-center justify-center text-3xl shrink-0">
                        {categoryIcon}
                    </div>
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                            {product.nameBn}
                        </h1>
                        <p className="text-xs sm:text-sm text-gray-500 mt-1">
                            {unit} · {categoryName}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-600 mt-2">
                            গতকালের তুলনায় আজ দাম{' '}
                            {isUp ? (
                                <>
                                    <span className="font-semibold text-gray-900">বেড়েছে</span> ·{' '}
                                    {toBanglaNumber(priceDiff)} টাকা
                                </>
                            ) : isDown ? (
                                <>
                                    <span className="font-semibold text-gray-900">কমেছে</span> ·{' '}
                                    {toBanglaNumber(priceDiff)} টাকা
                                </>
                            ) : (
                                <span className="font-semibold text-gray-900">অপরিবর্তিত আছে</span>
                            )}
                        </p>
                    </div>
                </div>

                {/* Today's Price Box */}
                <div className="bg-gray-50/90 border border-gray-200/80 rounded-xl px-5 py-3.5 text-center sm:min-w-[135px] self-start sm:self-auto">
                    <p className="text-xs text-gray-500">আজকের দাম</p>
                    <p className="text-2xl sm:text-3xl font-bold text-gray-900 my-0.5">
                        {toBanglaNumber(todayPrice)}
                    </p>
                    <p className="text-xs text-gray-500">টাকা / {unitLabel}</p>
                    <p
                        className={`text-xs font-semibold mt-1 ${isUp
                            ? 'text-red-600'
                            : isDown
                                ? 'text-emerald-600'
                                : 'text-gray-500'
                            }`}
                    >
                        {isUp ? '▲' : isDown ? '▼' : '—'}{' '}
                        {toBanglaNumber(Math.abs(changePct).toFixed(1))}%
                    </p>
                </div>
            </div>

            {/* Price Summary & Market-Wise Table Card */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-2xs mt-4">
                {/* Price Summary Section */}
                <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-4">
                    দামের সারসংক্ষেপ
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Lowest Price */}
                    <div className="rounded-xl border border-gray-200/80 p-4">
                        <p className="text-xs text-gray-500">সর্বনিম্ন দাম</p>
                        <p className="text-xl sm:text-2xl font-bold text-emerald-600 mt-1">
                            {toBanglaNumber(minPrice)}{' '}
                            <span className="text-sm font-medium">টাকা</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">সবচেয়ে কম দামের বাজার</p>
                    </div>

                    {/* Highest Price */}
                    <div className="rounded-xl border border-gray-200/80 p-4">
                        <p className="text-xs text-gray-500">সর্বাধিক দাম</p>
                        <p className="text-xl sm:text-2xl font-bold text-red-600 mt-1">
                            {toBanglaNumber(maxPrice)}{' '}
                            <span className="text-sm font-medium">টাকা</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">সবচেয়ে বেশি দামের বাজার</p>
                    </div>

                    {/* Average Price */}
                    <div className="rounded-xl border border-gray-200/80 p-4">
                        <p className="text-xs text-gray-500">গড় দাম</p>
                        <p className="text-xl sm:text-2xl font-bold text-emerald-700 mt-1">
                            {toBanglaNumber(avgPrice)}{' '}
                            <span className="text-sm font-medium">টাকা</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{unit}-এর হিসাবে</p>
                    </div>
                </div>

                {/* Market-Wise Prices Table */}
                <h2 className="text-base sm:text-lg font-bold text-gray-900 mt-7 mb-4">
                    বাজারভিত্তিক আজকের দাম
                </h2>

                <div className="overflow-x-auto rounded-xl border border-gray-200/80">
                    <table className="table border-collapse w-full">
                        <thead>
                            <tr className="bg-gray-50/80 text-gray-500 text-xs sm:text-sm border-b border-gray-200/80">
                                <th className="font-bold py-3.5 px-4 text-left">বাজার</th>
                                <th className="font-bold py-3.5 px-4 text-left">বিভাগ</th>
                                <th className="font-bold py-3.5 px-4 text-right">সর্বনিম্ন</th>
                                <th className="font-bold py-3.5 px-4 text-right">সর্বাধিক</th>
                                <th className="font-bold py-3.5 px-4 text-right">গড়</th>
                            </tr>
                        </thead>
                        <tbody className="text-xs sm:text-sm">
                            {markets.map((item, idx) => {
                                const mMin = Number(item.min ?? 0);
                                const mMax = Number(item.max ?? 0);
                                const mAvg = (mMin + mMax) / 2;

                                return (
                                    <tr
                                        key={`${item.market}-${idx}`}
                                        className="even:bg-[#F0F5F0] odd:bg-white border-b-2 border-gray-800 last:border-b-0 hover:bg-gray-50 transition-colors"
                                    >
                                        <td className="py-3.5 px-4 font-semibold text-gray-800">
                                            {item.market}
                                        </td>
                                        <td className="py-3.5 px-4 text-gray-500 font-semibold">
                                            {item.division}
                                        </td>
                                        <td className="py-3.5 px-4 text-right text-gray-600 font-semibold">
                                            {toBanglaNumber(mMin)} টাকা
                                        </td>
                                        <td className="py-3.5 px-4 text-right text-gray-600 font-semibold">
                                            {toBanglaNumber(mMax)} টাকা
                                        </td>
                                        <td className="py-3.5 px-4 text-right font-semibold text-gray-900">
                                            {toBanglaNumber(formatPrice(mAvg))} টাকা
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const SingleProductpage = ({ params }: { params: Promise<{ singleProduct: string }> }) => {
    return (
        <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-12 text-center text-gray-500">Loading...</div>}>
            <SingleProductContent params={params} />
        </Suspense>
    );
};

export default SingleProductpage;