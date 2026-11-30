import Link from 'next/link';
import MarqueeWrapper from './MarqueeWrapper';

interface Product {
    id: number;
    nameBn: string;
    today: number;
    image: string;
    change: {
        dir: 'up' | 'down';
        pct: number;
    };
}

async function getMarqueeProducts(): Promise<Product[]> {
    'use cache';
    const res = await fetch('https://api.api-store.workers.dev/api/bazardor/products');
    const data = await res.json();
    return data;
}

const Marquee = async () => {
    const products = await getMarqueeProducts();

    return (
        <div className="border-y border-gray-200 bg-[#fafafa]">
            <MarqueeWrapper>
                <div className="flex items-center">
                    {products.map((product: Product, index: number) => (
                        <Link href={`/product/${encodeURIComponent(product.id)}`} key={index}>
                            <div

                                className="flex items-center gap-2 px-5 py-2.5 border-r border-gray-200 whitespace-nowrap cursor-pointer hover:bg-gray-200/50 transition-colors"
                            >
                                <span className="text-base leading-none">{product.image}</span>
                                <span className="text-sm font-semibold text-gray-800">{product.nameBn}</span>
                                <span className="text-sm text-gray-600">{product.today} টাকা/কেজি</span>
                                <span
                                    className={`text-xs font-semibold flex items-center gap-0.5 ${product.change.dir === 'up' ? 'text-red-600' : 'text-emerald-600'
                                        }`}
                                >
                                    {product.change.dir === 'up' ? '▲' : '▼'} {product.change.pct}%
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </MarqueeWrapper>
        </div>
    );
};

export default Marquee;
