// Main App Component
const App = () => {
    const [userType, setUserType] = React.useState('seeker'); // 'seeker' or 'recruiter'
    const [currentPage, setCurrentPage] = React.useState('home');
    const [selectedJob, setSelectedJob] = React.useState(null);
    const [jobs, setJobs] = React.useState(jobsDatabase);
    const [filters, setFilters] = React.useState({});
    const [toasts, setToasts] = React.useState([]);

    const showToast = (message, type = 'success') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 3000);
    };

    const handleSearch = (searchFilters) => {
        setFilters(searchFilters);
        setCurrentPage('jobs');
    };

    const handleJobClick = (job) => {
        setSelectedJob(job);
        setCurrentPage('job-details');
    };

    const handleApply = (jobId, applicationData) => {
        showToast('Application submitted successfully!');
    };

    const handleJobPost = (newJob) => {
        setJobs(prev => [newJob, ...prev]);
    };

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return (
                    <>
                        <Hero
                            userType={userType}
                            onSearch={handleSearch}
                            setCurrentPage={setCurrentPage}
                        />
                        <section className="section">
                            <div className="container">
                                <div className="section-header">
                                    <h2 className="section-title">Featured Opportunities</h2>
                                    <p className="section-subtitle">
                                        Discover the latest job openings from top companies
                                    </p>
                                </div>
                                <div className="jobs-grid">
                                    {jobs.slice(0, 6).map(job => (
                                        <JobCard
                                            key={job.id}
                                            job={job}
                                            onClick={handleJobClick}
                                            userType={userType}
                                        />
                                    ))}
                                </div>
                                <div style={{ textAlign: 'center', marginTop: '48px' }}>
                                    <button
                                        className="btn btn-primary btn-lg"
                                        onClick={() => setCurrentPage('jobs')}
                                    >
                                        View All Jobs
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </section>
                    </>
                );

            case 'jobs':
                return (
                    <JobList
                        jobs={jobs}
                        onJobClick={handleJobClick}
                        userType={userType}
                        filters={filters}
                        onFilterChange={setFilters}
                    />
                );

            case 'job-details':
                return selectedJob ? (
                    <JobDetails
                        job={selectedJob}
                        onBack={() => setCurrentPage('jobs')}
                        userType={userType}
                        onApply={handleApply}
                    />
                ) : null;

            case 'dashboard':
                return userType === 'recruiter' ? (
                    <RecruiterDashboard
                        setCurrentPage={setCurrentPage}
                    />
                ) : (
                    <SeekerDashboard
                        setCurrentPage={setCurrentPage}
                    />
                );

            case 'post-job':
                return (
                    <PostJob
                        onJobPost={handleJobPost}
                        setCurrentPage={setCurrentPage}
                    />
                );

            case 'saved':
                return (
                    <SeekerDashboard
                        setCurrentPage={setCurrentPage}
                    />
                );

            default:
                return null;
        }
    };

    return (
        <>
            <Navbar
                userType={userType}
                setUserType={setUserType}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
            />

            <main style={{ flex: 1 }}>
                {renderPage()}
            </main>

            <Footer />

            {/* Toast Notifications */}
            {toasts.length > 0 && (
                <div className="toast-container">
                    {toasts.map(toast => (
                        <div key={toast.id} className={`toast toast-${toast.type}`}>
                            <svg className="toast-icon" viewBox="0 0 24 24" fill={toast.type === 'success' ? '#10b981' : '#ef4444'}>
                                {toast.type === 'success' ? (
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                ) : (
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                                )}
                            </svg>
                            <span className="toast-message">{toast.message}</span>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
};

// Render the App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
