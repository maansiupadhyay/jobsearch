// Job Card Component
const JobCard = ({ job, onClick, userType }) => {
    const getBadgeClass = (badge) => {
        switch (badge) {
            case 'featured': return 'badge-featured';
            case 'urgent': return 'badge-urgent';
            case 'new': return 'badge-new';
            case 'remote': return 'badge-remote';
            default: return '';
        }
    };

    return (
        <div className="job-card" onClick={() => onClick(job)}>
            <div className="job-card-header">
                <div className="company-logo">{job.companyLogo}</div>
                <div className="job-info">
                    <h3 className="job-title">{job.title}</h3>
                    <p className="company-name">{job.company}</p>
                </div>
                {job.badge && (
                    <span className={`job-badge ${getBadgeClass(job.badge)}`}>
                        {job.badge}
                    </span>
                )}
            </div>

            <div className="job-meta">
                <span className="job-meta-item">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    {job.location}
                </span>
                <span className="job-meta-item">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4z" />
                    </svg>
                    {job.type}
                </span>
                <span className="job-meta-item">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                        <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                    </svg>
                    {job.experience}
                </span>
                {job.remote && (
                    <span className="job-meta-item">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                        </svg>
                        Remote
                    </span>
                )}
            </div>

            <div className="job-tags">
                {job.skills.slice(0, 4).map(skill => (
                    <span key={skill} className="job-tag">{skill}</span>
                ))}
            </div>

            <div className="job-card-footer">
                <span className="job-salary">{job.salary}</span>
                <span className="job-posted">{job.posted}</span>
            </div>
        </div>
    );
};
