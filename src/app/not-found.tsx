import Link from 'next/link';
import React from 'react';

const quickCategories = [
    { name: 'চাল', slug: 'chal', icon: '🍚' },
    { name: 'ডাল', slug: 'dal', icon: '🫘' },
    { name: 'তেল', slug: 'tel', icon: '🫙' },
    { name: 'সবজি', slug: 'sobji', icon: '🥬' },
];

const NotFound = () => {
    return (
        <div className="max-w-lg mx-auto px-4 py-12 sm:py-16">
            <div className="bg-white rounded-2xl border border-gray-200/80 p-7 sm:p-10 shadow-2xs text-center">
                {/* Icon Badge */}
                <div className="w-16 h-16 rounded-2xl bg-[#eef5f0] text-[#0c8a3e] mx-auto flex items-center justify-center">
                    <svg
                        className="w-8 h-8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                        />
                    </svg>
                </div>

                {/* 404 Code */}
                <p className="text-5xl sm:text-6xl font-extrabold text-[#0c8a3e] tracking-tight mt-5">
                    ৪০৪
                </p>

                {/* Title & Description */}
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mt-3">
                    পৃষ্ঠাটি খুঁজে পাওয়া যায়নি
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed">
                    আপনি যে পৃষ্ঠাটি খুঁজছেন তা সরানো হয়েছে, নাম পরিবর্তন করা হয়েছে অথবা বর্তমানে উপলব্ধ নেই।
                </p>

                {/* Primary & Secondary Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7">
                    <Link
                        href="/"
                        className="btn w-full sm:w-auto h-11 min-h-0 px-6 rounded-xl bg-[#0c8a3e] hover:bg-[#097233] border-none text-white font-semibold text-sm shadow-none"
                    >
                        ← হোম পেজে ফিরে যান
                    </Link>
                    <Link
                        href="/categories"
                        className="btn btn-outline w-full sm:w-auto h-11 min-h-0 px-5 rounded-xl border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-gray-700 font-medium text-sm shadow-none"
                    >
                        আজকের বাজার দর দেখুন
                    </Link>
                </div>

                {/* Popular Categories Quick Links */}
                <div className="border-t border-gray-200/80 mt-7 pt-5">
                    <p className="text-xs text-gray-400 mb-3">জনপ্রিয় ক্যাটাগরি</p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                        {quickCategories.map((cat) => (
                            <Link
                                key={cat.slug}
                                href={`/categories/${cat.slug}`}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200/80 bg-gray-50/70 hover:bg-[#eef5f0] hover:border-[#0c8a3e]/30 hover:text-[#0c8a3e] text-xs font-medium text-gray-700 transition-colors"
                            >
                                <span>{cat.icon}</span>
                                <span>{cat.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotFound;