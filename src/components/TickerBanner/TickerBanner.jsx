import './TickerBanner.css';

const TickerBanner = () => {
    const items = [
        "WHO-GMP CERTIFIED",
        "ISO 9001:2015",
        "EXPORTING TO 20+ COUNTRIES",
        "100% QUALITY ASSURANCE",
        "24/7 CUSTOMER SUPPORT",
        "ADVANCED R&D FACILITIES",
        "TRUSTED GLOBAL PARTNER"
    ];

    // Repeat items to ensure smooth infinite loop
    const displayItems = [...items, ...items, ...items];

    return (
        <div className="ticker-banner">
            <div className="ticker-banner__track">
                {displayItems.map((item, index) => (
                    <div key={index} className="ticker-banner__item">
                        <span className="ticker-banner__dot" />
                        {item}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TickerBanner;
