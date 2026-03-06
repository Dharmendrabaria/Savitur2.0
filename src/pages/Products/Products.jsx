import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import PageHero from '../../components/PageHero/PageHero';
import ProductCard from '../../components/ProductCard/ProductCard';
import productsData from '../../data/products.json';
import './Products.css';

const Products = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryParam = searchParams.get('category') || 'All';

    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState(categoryParam);
    const [sortBy, setSortBy] = useState('name-asc');

    const categories = ['All', ...productsData.categories];

    // Sync state with URL
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        setActiveCategory(categoryParam);
    }, [categoryParam]);

    const handleCategoryChange = (cat) => {
        setActiveCategory(cat);
        if (cat === 'All') {
            searchParams.delete('category');
        } else {
            searchParams.set('category', cat);
        }
        setSearchParams(searchParams);
    };

    const handleClearFilters = () => {
        setSearchQuery('');
        setSortBy('name-asc');
        handleCategoryChange('All');
    };

    const filteredProducts = useMemo(() => {
        let result = productsData.products;

        if (activeCategory !== 'All') {
            result = result.filter(p => p.category === activeCategory);
        }

        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(q) ||
                (p.cas && p.cas.toLowerCase().includes(q))
            );
        }

        return result.sort((a, b) => {
            if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
            if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
            return 0; // Default order
        });
    }, [activeCategory, searchQuery, sortBy]);

    return (
        <motion.main
            initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="products-page"
        >
            <PageHero
                title={activeCategory === 'All' ? 'Our Products' : activeCategory}
                breadcrumb={{ parent: 'Products', parentPath: '/products', current: activeCategory }}
            />

            <section className="section bg-secondary">
                <div className="container">

                    {/* Controls Bar */}
                    <div className="products-controls" data-aos="fade-up">
                        <h2 className="products-controls__title">
                            {activeCategory}: <span>{filteredProducts.length} Products</span>
                        </h2>

                        <div className="products-controls__actions">
                            <div className="products-search">
                                <FiSearch className="products-search__icon" />
                                <input
                                    type="text"
                                    placeholder="Search products or CAS..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                {searchQuery && (
                                    <button className="products-search__clear" onClick={() => setSearchQuery('')}>
                                        <FiX />
                                    </button>
                                )}
                            </div>

                            <div className="products-sort">
                                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                                    <option value="default">Sort By</option>
                                    <option value="name-asc">Name (A-Z)</option>
                                    <option value="name-desc">Name (Z-A)</option>
                                </select>
                            </div>

                            <button
                                className="btn btn-outline btn-sm products-clear-btn"
                                onClick={handleClearFilters}
                            >
                                Clear Filters
                            </button>
                        </div>
                    </div>

                    <div className="products-layout">

                        {/* Sidebar / Categories */}
                        <aside className="products-sidebar" data-aos="fade-right">
                            <div className="products-sidebar__inner">
                                <h3 className="products-sidebar__title">
                                    <FiFilter /> Categories
                                </h3>
                                <ul className="products-category-list">
                                    {categories.map(cat => (
                                        <li key={cat}>
                                            <button
                                                className={`products-category-btn ${activeCategory === cat ? 'active' : ''}`}
                                                onClick={() => handleCategoryChange(cat)}
                                            >
                                                {cat}
                                                {cat !== 'All' && (
                                                    <span className="products-category-count">
                                                        {productsData.products.filter(p => p.category === cat).length}
                                                    </span>
                                                )}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </aside>

                        {/* Grid */}
                        <div className="products-grid-wrapper">
                            {filteredProducts.length === 0 ? (
                                <div className="products-empty">
                                    <h3>No products found</h3>
                                    <p>We couldn't find any products matching your current filters.</p>
                                    <button className="btn btn-primary" onClick={handleClearFilters}>
                                        Clear Filters
                                    </button>
                                </div>
                            ) : (
                                <motion.div layout className="products-grid">
                                    <AnimatePresence>
                                        {filteredProducts.map((product) => (
                                            <motion.div
                                                layout
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                transition={{ duration: 0.2 }}
                                                key={product.id}
                                            >
                                                <ProductCard product={product} />
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </motion.div>
                            )}
                        </div>

                    </div>

                </div>
            </section>
        </motion.main>
    );
};

export default Products;
