import React from 'react';
import './BottomNav.css';

const BottomNav: React.FC = () => {
    return (
        <div className="bottom-nav-container">
            <div className="bottom-nav">
                <div className="nav-header">
                    <span className="nav-name">abdessatar gouga</span>
                    <span className="nav-action">[ about ]</span>
                </div>

                <div className="nav-content">
                    <p className="nav-bio">
                        a product & web designer based in algeria.
                    </p>
                    <div className="nav-footer">
                        <span>@grizzshutsdown / contact@grizz.fyi</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BottomNav;
