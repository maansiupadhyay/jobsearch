// Hero Component
const Hero = ({ userType, onSearch, setCurrentPage }) => {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [location, setLocation] = React.useState('');
    const [category, setCategory] = React.useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch({ searchTerm, location, category });
        setCurrentPage('jobs');
    };

    return (
        <section className="hero">
            <div className="floating-cards">
                <div className="floating-card">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4z" />
                    </svg>
                </div>
                <div className="floating-card">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                </div>
                <div className="floating-card">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M12 5.9c1.16 0 2.1.94 2.1 2.1s-.94 2.1-2.1 2.1S9.9 9.16 9.9 8s.94-2.1 2.1-2.1m0 9c2.97 0 6.1 1.46 6.1 2.1v1.1H5.9V17c0-.64 3.13-2.1 6.1-2.1M12 4C9.79 4 8 5.79 8 8s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 9c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z" />
                    </svg>
                </div>
                <div className="floating-card">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                    </svg>
                </div>
            </div>

            <div className="container">
                <div className="hero-content">
                    <div className="hero-badge">
                        <span className="hero-badge-dot"></span>
                        {userType === 'recruiter'
                            ? 'Find Top Talent Today'
                            : '10,000+ Jobs Available'}
                    </div>

                    <h1 className="hero-title">
                        {userType === 'recruiter'
                            ? <>Hire the <span>Best Talent</span> for Your Team</>
                            : <>Find Your <span>Dream Job</span> Today</>
                        }
                    </h1>

                    <p className="hero-subtitle">
                        {userType === 'recruiter'
                            ? 'Connect with qualified candidates and build your dream team. Post jobs and find the perfect match for your company.'
                            : 'Discover thousands of job opportunities from top companies. Your next career move is just a click away.'
                        }
                    </p>

                    <div className="hero-search">
                        <form className="search-form" onSubmit={handleSearch}>
                            <div className="search-input-group">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Job title, keywords, or company"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>

                            <div className="search-divider"></div>

                            <div className="search-input-group">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                </svg>
                                <select
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                >
                                    {locations.map(loc => (
                                        <option key={loc} value={loc === 'All Locations' ? '' : loc}>{loc}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="search-divider"></div>

                            <div className="search-input-group">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
                                </svg>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    {categories.map(cat => (
                                        <option key={cat} value={cat === 'All Categories' ? '' : cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            <button type="submit" className="search-btn">
                                Search Jobs
                            </button>
                        </form>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <div className="stat-number">10K+</div>
                            <div className="stat-label">Active Jobs</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">8K+</div>
                            <div className="stat-label">Companies</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">50K+</div>
                            <div className="stat-label">Job Seekers</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">95%</div>
                            <div className="stat-label">Success Rate</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
