// Job List Component
const JobList = ({ jobs, onJobClick, userType, filters, onFilterChange }) => {
    const [filteredJobs, setFilteredJobs] = React.useState(jobs);

    React.useEffect(() => {
        let result = [...jobs];

        if (filters.searchTerm) {
            const term = filters.searchTerm.toLowerCase();
            result = result.filter(job =>
                job.title.toLowerCase().includes(term) ||
                job.company.toLowerCase().includes(term) ||
                job.skills.some(skill => skill.toLowerCase().includes(term))
            );
        }

        if (filters.location) {
            result = result.filter(job => job.location === filters.location);
        }

        if (filters.category) {
            result = result.filter(job => job.category === filters.category);
        }

        if (filters.type) {
            result = result.filter(job => job.type === filters.type);
        }

        if (filters.remote) {
            result = result.filter(job => job.remote);
        }

        setFilteredJobs(result);
    }, [jobs, filters]);

    return (
        <section className="section" style={{ paddingTop: '120px' }}>
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        {userType === 'recruiter' ? 'Browse All Jobs' : 'Available Opportunities'}
                    </h2>
                    <p className="section-subtitle">
                        {filteredJobs.length} jobs found matching your criteria
                    </p>
                </div>

                <div className="filters-bar">
                    <div className="filter-group">
                        <label className="filter-label">Category:</label>
                        <select
                            className="filter-select"
                            value={filters.category || ''}
                            onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat === 'All Categories' ? '' : cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-group">
                        <label className="filter-label">Type:</label>
                        <select
                            className="filter-select"
                            value={filters.type || ''}
                            onChange={(e) => onFilterChange({ ...filters, type: e.target.value })}
                        >
                            {jobTypes.map(type => (
                                <option key={type} value={type === 'All Types' ? '' : type}>{type}</option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-group">
                        <label className="filter-label">Location:</label>
                        <select
                            className="filter-select"
                            value={filters.location || ''}
                            onChange={(e) => onFilterChange({ ...filters, location: e.target.value })}
                        >
                            {locations.map(loc => (
                                <option key={loc} value={loc === 'All Locations' ? '' : loc}>{loc}</option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-group">
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                checked={filters.remote || false}
                                onChange={(e) => onFilterChange({ ...filters, remote: e.target.checked })}
                                style={{ width: '16px', height: '16px' }}
                            />
                            <span className="filter-label" style={{ marginBottom: 0 }}>Remote Only</span>
                        </label>
                    </div>

                    {(filters.category || filters.type || filters.location || filters.remote || filters.searchTerm) && (
                        <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => onFilterChange({})}
                        >
                            Clear Filters
                        </button>
                    )}
                </div>

                {filteredJobs.length > 0 ? (
                    <div className="jobs-grid">
                        {filteredJobs.map(job => (
                            <JobCard
                                key={job.id}
                                job={job}
                                onClick={onJobClick}
                                userType={userType}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                            </svg>
                        </div>
                        <h3 className="empty-state-title">No Jobs Found</h3>
                        <p className="empty-state-description">
                            Try adjusting your filters or search criteria to find more opportunities.
                        </p>
                        <button
                            className="btn btn-primary"
                            onClick={() => onFilterChange({})}
                        >
                            Clear All Filters
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};
