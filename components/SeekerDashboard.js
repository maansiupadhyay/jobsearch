// Seeker Dashboard Component
const SeekerDashboard = ({ setCurrentPage }) => {
    const [applications, setApplications] = React.useState(seekerApplications);
    const [savedJobs, setSavedJobs] = React.useState(jobsDatabase.slice(0, 3));
    const [activeTab, setActiveTab] = React.useState('applications');

    const getStatusBadge = (status) => {
        switch (status) {
            case 'pending': return 'status-pending';
            case 'reviewed': return 'status-reviewed';
            case 'accepted': return 'status-accepted';
            case 'rejected': return 'status-rejected';
            default: return '';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'pending': return 'Application Submitted';
            case 'reviewed': return 'Under Review';
            case 'accepted': return 'Accepted';
            case 'rejected': return 'Not Selected';
            default: return status;
        }
    };

    const stats = {
        totalApplications: applications.length,
        pending: applications.filter(a => a.status === 'pending').length,
        reviewed: applications.filter(a => a.status === 'reviewed').length,
        accepted: applications.filter(a => a.status === 'accepted').length
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <div className="container">
                    <h1 className="dashboard-title">My Dashboard</h1>
                    <p className="dashboard-subtitle">Track your job applications and saved opportunities</p>
                    <div className="dashboard-stats">
                        <div className="dashboard-stat-card">
                            <div className="dashboard-stat-value">{stats.totalApplications}</div>
                            <div className="dashboard-stat-label">Total Applications</div>
                        </div>
                        <div className="dashboard-stat-card">
                            <div className="dashboard-stat-value">{stats.pending}</div>
                            <div className="dashboard-stat-label">Pending</div>
                        </div>
                        <div className="dashboard-stat-card">
                            <div className="dashboard-stat-value">{stats.reviewed}</div>
                            <div className="dashboard-stat-label">Under Review</div>
                        </div>
                        <div className="dashboard-stat-card">
                            <div className="dashboard-stat-value">{stats.accepted}</div>
                            <div className="dashboard-stat-label">Accepted</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="dashboard-content">
                <div className="container">
                    <div className="dashboard-grid">
                        <div className="dashboard-sidebar">
                            <nav className="sidebar-nav">
                                <a href="#" className={`sidebar-link ${activeTab === 'applications' ? 'active' : ''}`}
                                    onClick={(e) => { e.preventDefault(); setActiveTab('applications'); }}>
                                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" /></svg>
                                    My Applications
                                </a>
                                <a href="#" className={`sidebar-link ${activeTab === 'saved' ? 'active' : ''}`}
                                    onClick={(e) => { e.preventDefault(); setActiveTab('saved'); }}>
                                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" /></svg>
                                    Saved Jobs
                                </a>
                                <a href="#" className="sidebar-link" onClick={(e) => { e.preventDefault(); setCurrentPage('jobs'); }}>
                                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" /></svg>
                                    Browse Jobs
                                </a>
                            </nav>
                        </div>
                        <div className="dashboard-main">
                            {activeTab === 'applications' && (
                                <div className="dashboard-card">
                                    <div className="dashboard-card-header">
                                        <h2 className="dashboard-card-title">My Applications</h2>
                                        <button className="btn btn-primary btn-sm" onClick={() => setCurrentPage('jobs')}>Find More Jobs</button>
                                    </div>
                                    {applications.map((app) => (
                                        <div key={app.id} className="my-application-card">
                                            <div className="my-application-header">
                                                <div className="my-application-job">
                                                    <div className="my-application-logo">{app.job.companyLogo}</div>
                                                    <div>
                                                        <h3 className="my-application-title">{app.job.title}</h3>
                                                        <p className="my-application-company">{app.job.company}</p>
                                                    </div>
                                                </div>
                                                <span className={`status-badge ${getStatusBadge(app.status)}`}>{getStatusText(app.status)}</span>
                                            </div>
                                            <div className="my-application-footer">
                                                <span className="application-date">Applied {Math.floor((Date.now() - app.appliedDate) / (1000 * 60 * 60 * 24))} days ago</span>
                                                <button className="btn btn-ghost btn-sm">View Details</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === 'saved' && (
                                <div className="dashboard-card">
                                    <div className="dashboard-card-header">
                                        <h2 className="dashboard-card-title">Saved Jobs</h2>
                                    </div>
                                    {savedJobs.map((job) => (
                                        <div key={job.id} className="my-application-card">
                                            <div className="my-application-header">
                                                <div className="my-application-job">
                                                    <div className="my-application-logo">{job.companyLogo}</div>
                                                    <div>
                                                        <h3 className="my-application-title">{job.title}</h3>
                                                        <p className="my-application-company">{job.company}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="my-application-footer">
                                                <span className="application-date">Posted {job.posted}</span>
                                                <button className="btn btn-primary btn-sm">Apply Now</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
