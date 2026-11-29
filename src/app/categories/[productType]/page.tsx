import React from 'react';

const getProductType = async (productType: string) => {
    'use cache';
    const res = await fetch(`https://api.api-store.workers.dev/api/bazardor/products?category=${productType}`);
    return res.json();
}

const ProductOneCategoryPage = () => {

    

    return (
        <div>
            



        </div>
    );
};

export default ProductOneCategoryPage;