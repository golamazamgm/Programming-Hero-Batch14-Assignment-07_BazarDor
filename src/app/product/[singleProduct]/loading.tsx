import React from 'react';

const ProductLoading = () => {
    return (
        <div
            className="max-w-7xl mx-auto px-4 py-4 space-y-4 animate-pulse"
            role="status"
            aria-live="polite"
            aria-label="পণ্যের তথ্য লোড হচ্ছে"
        >
            {/* Breadcrumb Skeleton */}
            <div className="flex items-center gap-2 mb-4">
                <div className="h-4 w-10 bg-gray-200/80 rounded" />
                <div className="h-4 w-3 bg-gray-200/60 rounded" />
                <div className="h-4 w-14 bg-gray-200/80 rounded" />
                <div className="h-4 w-3 bg-gray-200/60 rounded" />
                <div className="h-4 w-28 bg-gray-200/80 rounded" />
            </div>

            {/* Product Hero Card Skeleton */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gray-200/70 shrink-0" />
                    <div className="space-y-2.5">
                        <div className="h-7 w-48 bg-gray-200/80 rounded-lg" />
                        <div className="h-4 w-32 bg-gray-200/60 rounded" />
                        <div className="h-4 w-56 bg-gray-200/60 rounded" />
                    </div>
                </div>
                <div className="bg-gray-50/90 border border-gray-200/80 rounded-xl px-5 py-3.5 w-36 h-28 self-start sm:self-auto" />
            </div>

            {/* Price Summary & Market Table Skeleton */}
            <div className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-2xs">
                <div className="h-6 w-36 bg-gray-200/80 rounded mb-4" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {Array.from({ length: 3 }).map((_, idx) => (
                        <div key={idx} className="rounded-xl border border-gray-200/80 p-4 space-y-2">
                            <div className="h-3.5 w-20 bg-gray-200/60 rounded" />
                            <div className="h-7 w-28 bg-gray-200/80 rounded" />
                            <div className="h-3 w-32 bg-gray-200/60 rounded" />
                        </div>
                    ))}
                </div>

                <div className="h-6 w-48 bg-gray-200/80 rounded mt-7 mb-4" />

                <div className="rounded-xl border border-gray-200/80 overflow-hidden">
                    <div className="h-10 bg-gray-100/80 border-b border-gray-200/80" />
                    {Array.from({ length: 6 }).map((_, idx) => (
                        <div
                            key={idx}
                            className={`h-12 border-b border-gray-200/60 last:border-b-0 ${
                                idx % 2 === 1 ? 'bg-[#F0F5F0]' : 'bg-white'
                            }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductLoading;
