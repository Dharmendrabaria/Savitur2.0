import { Link } from 'react-router-dom';
import './ProductCard.css';

const categoryColors = {
    'API': { bg: '#eff6ff', color: '#1a5276', border: '#bfdbfe' },
    'Intermediate': { bg: '#fff7ed', color: '#c2410c', border: '#fed7aa' },
    'Excipients': { bg: '#f0fdf4', color: '#166534', border: '#bbf7d0' },
    'Lab Chemicals & Reagents': { bg: '#fdf4ff', color: '#7e22ce', border: '#e9d5ff' },
    'Finished Formulation': { bg: '#fef2f2', color: '#991b1b', border: '#fecaca' },
};

const ProductCard = ({ product }) => {
    const colors = categoryColors[product.category] || categoryColors['API'];

    return (
        <div className="product-card">
            <div className="product-card__header">
                <span
                    className="product-card__badge"
                    style={{ background: colors.bg, color: colors.color, border: `1px solid ${colors.border}` }}
                >
                    {product.category}
                </span>
                <div className="product-card__icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </div>

            <h3 className="product-card__name">{product.name}</h3>

            {product.cas && product.cas !== 'N/A' && (
                <div className="product-card__cas">
                    <span className="product-card__cas-label">CAS:</span>
                    <span className="product-card__cas-value">{product.cas}</span>
                </div>
            )}

            <p className="product-card__desc">{product.description}</p>

            <div className="product-card__footer">
                <Link
                    to={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="product-card__cta"
                >
                    Request Quote →
                </Link>
            </div>
        </div>
    );
};

export default ProductCard;
