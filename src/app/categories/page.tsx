import Link from 'next/link';

interface BazarDorCategory {
    id: string;
    slug: string;
    nameBn: string;
    icon: string;
}

async function getCategories(): Promise<BazarDorCategory[]> {
    'use cache';
    const res = await fetch('https://api.api-store.workers.dev/api/bazardor/categories');
    return res.json();
}

const Categorypage = async () => {
    const categories = await getCategories();

    return (
        <section className="max-w-7xl mx-auto px-4 py-6 mb-4 md:mb-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                        ক্যাটাগরি
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        আপনার প্রয়োজনীয় পণ্যের ক্যাটাগরি বেছে নিন
                    </p>
                </div>
                <span className="text-xs font-medium bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
                    মোট {categories.length.toLocaleString('bn-BD')}টি ক্যাটাগরি
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map((category) => (
                    <Link
                        key={category.id}
                        href={`/categories/${category.slug}`}
                        className="group flex items-center justify-between bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-500/40 hover:-translate-y-1 transition-all duration-200"
                    >
                        <div className="flex items-center gap-4">
                            {/* Icon Badge */}
                            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-emerald-50 text-2xl group-hover:bg-emerald-600 group-hover:scale-110 transition-all duration-200">
                                <span>{category.icon}</span>
                            </div>

                            {/* Category Name */}
                            <div>
                                <h2 className="text-lg font-semibold text-gray-800 group-hover:text-emerald-700 transition-colors">
                                    {category.nameBn}
                                </h2>
                                <span className="text-xs text-gray-400">
                                    সকল পণ্য দেখুন
                                </span>
                            </div>
                        </div>

                        {/* Hover Arrow Indicator */}
                        <span className="text-gray-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all duration-200">
                            →
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default Categorypage;
