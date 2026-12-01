import React from 'react';

const LoadingSection = () => {
    return (
        <div
            className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-6"
            role="status"
            aria-live="polite"
            aria-label="লোড হচ্ছে"
        >
            {/* Subtle loading status pill */}
            <div className="flex items-center justify-center">
                <div className="inline-flex items-center gap-2.5 bg-white border border-gray-200/80 rounded-full px-4 py-1.5 shadow-2xs">
                    <span className="w-4 h-4 rounded-full border-2 border-[#05893E]/25 border-t-[#05893E] animate-spin" />
                    <span className="text-xs sm:text-sm font-medium text-gray-700">
                        তথ্য লোড হচ্ছে...
                    </span>
                </div>
            </div>

            {/* Hero / Header Card Skeleton */}
            <div className="bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 shadow-2xs animate-pulse">
                <div className="flex flex-col lg:flex-row justify-between gap-6">
                    <div className="space-y-3.5 max-w-xl w-full">
                        <div className="h-6 w-36 bg-emerald-100/70 rounded-full" />
                        <div className="h-8 sm:h-9 w-3/4 bg-gray-200/80 rounded-xl" />
                        <div className="h-4 w-full bg-gray-200/60 rounded-lg" />
                        <div className="h-4 w-5/6 bg-gray-200/60 rounded-lg" />
                        <div className="pt-2">
                            <div className="h-10 w-36 bg-emerald-200/60 rounded-lg" />
                        </div>
                    </div>
                    <div className="hidden lg:block w-56 h-40 bg-gray-100 rounded-2xl shrink-0" />
                </div>
            </div>

            {/* Section Title Skeleton */}
            <div className="animate-pulse">
                <div className="h-7 w-52 bg-gray-200/80 rounded-lg mb-4" />

                {/* Product Card Grid Skeleton */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div
                            key={index}
                            className="bg-[#FAFCFA] border border-[#E1E8E1] rounded-2xl p-5 flex flex-col justify-between gap-4"
                        >
                            <div className="flex items-center gap-3.5">
                                <div className="w-12 h-12 rounded-xl bg-gray-200/70 shrink-0" />
                                <div className="space-y-2 flex-1">
                                    <div className="h-4 w-3/4 bg-gray-200/80 rounded" />
                                    <div className="h-3 w-1/3 bg-gray-200/60 rounded" />
                                </div>
                            </div>
                            <div className="flex items-end justify-between pt-1">
                                <div className="space-y-1.5">
                                    <div className="h-3 w-16 bg-gray-200/60 rounded" />
                                    <div className="h-5 w-24 bg-gray-200/80 rounded" />
                                </div>
                                <div className="h-6 w-14 bg-gray-200/70 rounded-full" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LoadingSection;