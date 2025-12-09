// Navbar Component
const Navbar = ({ userType, setUserType, currentPage, setCurrentPage }) => {
    const [scrolled, setScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = userType === 'recruiter'
        ? [
            { id: 'home', label: 'Home' },
            { id: 'jobs', label: 'Browse Jobs' },
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'post-job', label: 'Post Job' }
        ]
        : [
            { id: 'home', label: 'Home' },
            { id: 'jobs', label: 'Find Jobs' },
            { id: 'dashboard', label: 'My Applications' },
            { id: 'saved', label: 'Saved Jobs' }
        ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                <a href="#" className="navbar-logo" onClick={() => setCurrentPage('home')}>
                    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="40" height="40" rx="10" fill="url(#logo-gradient)" />
                        <path d="M12 14h16v3H12v-3zM12 20h12v3H12v-3zM12 26h16v3H12v-3z" fill="white" />
                        <defs>
                            <linearGradient id="logo-gradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#2563eb" />
                                <stop offset="1" stopColor="#1d4ed8" />
                            </linearGradient>
                        </defs>
                    </svg>
                    JobConnect
                </a>

                <div className="navbar-nav">
                    {navLinks.map(link => (
                        <a
                            key={link.id}
                            href="#"
                            className={`nav-link ${currentPage === link.id ? 'active' : ''}`}
                            onClick={(e) => {
                                e.preventDefault();
                                setCurrentPage(link.id);
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                <div className="navbar-actions">
                    <div className="user-type-toggle">
                        <button
                            className={`toggle-btn ${userType === 'seeker' ? 'active' : ''}`}
                            onClick={() => setUserType('seeker')}
                        >
                            Job Seeker
                        </button>
                        <button
                            className={`toggle-btn ${userType === 'recruiter' ? 'active' : ''}`}
                            onClick={() => setUserType('recruiter')}
                        >
                            Recruiter
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};
