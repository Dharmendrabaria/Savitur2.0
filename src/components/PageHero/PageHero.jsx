import { Link } from 'react-router-dom';
import './PageHero.css';

const PageHero = ({ title, breadcrumb }) => {
    return (
        <section className="page-hero">
            <div className="page-hero__bg">
                <div className="page-hero__overlay" />
            </div>
            <div className="container page-hero__content">
                <h1 className="page-hero__title">{title}</h1>
                <nav className="page-hero__breadcrumb" aria-label="breadcrumb">
                    <Link to="/">Home</Link>
                    {breadcrumb && (
                        <>
                            <span className="page-hero__breadcrumb-sep">›</span>
                            {breadcrumb.parent && (
                                <>
                                    <Link to={breadcrumb.parentPath || '#'}>{breadcrumb.parent}</Link>
                                    <span className="page-hero__breadcrumb-sep">›</span>
                                </>
                            )}
                            <span className="page-hero__breadcrumb-current">{breadcrumb.current}</span>
                        </>
                    )}
                </nav>
            </div>
        </section>
    );
};

export default PageHero;
