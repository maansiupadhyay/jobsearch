// Recruiter Dashboard Component
const RecruiterDashboard = ({ setCurrentPage, onViewApplications }) => {
    const [activeTab, setActiveTab] = React.useState('overview');
    const [myJobs, setMyJobs] = React.useState(recruiterJobs);

    const stats = {
        totalJobs: myJobs.length,
        totalViews: myJobs.reduce((sum, job) => sum + job.recruiterStats.views, 0),
        totalApplications: myJobs.reduce((sum, job) => sum + job.recruiterStats.applications, 0),
        activeJobs: myJobs.filter(job => job.status === 'active').length
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'active': return 'status-active';
            case 'closed': return 'status-closed';
            default: return '';
        }
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <div className="container">
                    <h1 className="dashboard-title">Recruiter Dashboard</h1>
                    <p className="dashboard-subtitle">Manage your job postings and review applications</p>

                    <div className="dashboard-stats">
                        <div className="dashboard-stat-card">
                            <div className="dashboard-stat-value">{stats.totalJobs}</div>
                            <div className="dashboard-stat-label">Total Jobs Posted</div>
                        </div>
                        <div className="dashboard-stat-card">
                            <div className="dashboard-stat-value">{stats.activeJobs}</div>
                            <div className="dashboard-stat-label">Active Listings</div>
                        </div>
                        <div className="dashboard-stat-card">
                            <div className="dashboard-stat-value">{stats.totalViews.toLocaleString()}</div>
                            <div className="dashboard-stat-label">Total Views</div>
                        </div>
                        <div className="dashboard-stat-card">
                            <div className="dashboard-stat-value">{stats.totalApplications}</div>
                            <div className="dashboard-stat-label">Total Applications</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="dashboard-content">
                <div className="container">
                    <div className="dashboard-grid">
                        <div className="dashboard-sidebar">
                            <nav className="sidebar-nav">
                                <a
                                    href="#"
                                    className={`sidebar-link ${activeTab === 'overview' ? 'active' : ''}`}
                                    onClick={(e) => { e.preventDefault(); setActiveTab('overview'); }}
                                >
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
                                    </svg>
                                    Overview
                                </a>
                                <a
                                    href="#"
                                    className={`sidebar-link ${activeTab === 'my-jobs' ? 'active' : ''}`}
                                    onClick={(e) => { e.preventDefault(); setActiveTab('my-jobs'); }}
                                >
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4z" />
                                    </svg>
                                    My Job Postings
                                </a>
                                <a
                                    href="#"
                                    className={`sidebar-link ${activeTab === 'applications' ? 'active' : ''}`}
                                    onClick={(e) => { e.preventDefault(); setActiveTab('applications'); }}
                                >
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                                    </svg>
                                    All Applications
                                </a>
                                <a
                                    href="#"
                                    className="sidebar-link"
                                    onClick={(e) => { e.preventDefault(); setCurrentPage('post-job'); }}
                                >
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                                    </svg>
                                    Post New Job
                                </a>
                            </nav>
                        </div>

                        <div className="dashboard-main">
                            {activeTab === 'overview' && (
                                <>
                                    <div className="dashboard-card">
                                        <div className="dashboard-card-header">
                                            <h2 className="dashboard-card-title">Recent Applications</h2>
                                            <button className="btn btn-ghost btn-sm" onClick={() => setActiveTab('applications')}>
                                                View All
                                            </button>
                                        </div>
                                        {applicationsDatabase.slice(0, 5).map((app) => {
                                            const job = jobsDatabase.find(j => j.id === app.jobId);
                                            return (
                                                <div key={app.id} className="application-card">
                                                    <div className="applicant-avatar">
                                                        {app.applicantName.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <div className="applicant-info">
                                                        <div className="applicant-name">{app.applicantName}</div>
                                                        <div className="applicant-details">Applied for {job?.title}</div>
                                                    </div>
                                                    <span className={`status-badge status-${app.status}`}>
                                                        {app.status}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="dashboard-card">
                                        <div className="dashboard-card-header">
                                            <h2 className="dashboard-card-title">Active Job Listings</h2>
                                            <button className="btn btn-primary btn-sm" onClick={() => setCurrentPage('post-job')}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                                                </svg>
                                                Post New Job
                                            </button>
                                        </div>
                                        <div className="table-container">
                                            <table className="table">
                                                <thead>
                                                    <tr>
                                                        <th>Job Title</th>
                                                        <th>Views</th>
                                                        <th>Applications</th>
                                                        <th>Status</th>
                                                        <th>Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {myJobs.map((job) => (
                                                        <tr key={job.id}>
                                                            <td>
                                                                <div style={{ fontWeight: 600 }}>{job.title}</div>
                                                                <div style={{ fontSize: '14px', color: '#64748b' }}>{job.company}</div>
                                                            </td>
                                                            <td>{job.recruiterStats.views.toLocaleString()}</td>
                                                            <td>{job.recruiterStats.applications}</td>
                                                            <td>
                                                                <span className={`status-badge ${getStatusBadge(job.status)}`}>
                                                                    {job.status}
                                                                </span>
                                                            </td>
                                                            <td>
                                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                                    <button className="btn btn-ghost btn-sm">Edit</button>
                                                                    <button className="btn btn-ghost btn-sm" onClick={() => setActiveTab('applications')}>
                                                                        View Apps
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </>
                            )}

                            {activeTab === 'my-jobs' && (
                                <div className="dashboard-card">
                                    <div className="dashboard-card-header">
                                        <h2 className="dashboard-card-title">My Job Postings</h2>
                                        <button className="btn btn-primary btn-sm" onClick={() => setCurrentPage('post-job')}>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                                            </svg>
                                            Post New Job
                                        </button>
                                    </div>
                                    <div className="table-container">
                                        <table className="table">
                                            <thead>
                                                <tr>
                                                    <th>Job Title</th>
                                                    <th>Location</th>
                                                    <th>Posted</th>
                                                    <th>Views</th>
                                                    <th>Applications</th>
                                                    <th>Status</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {myJobs.map((job) => (
                                                    <tr key={job.id}>
                                                        <td>
                                                            <div style={{ fontWeight: 600 }}>{job.title}</div>
                                                            <div style={{ fontSize: '14px', color: '#64748b' }}>{job.company}</div>
                                                        </td>
                                                        <td>{job.location}</td>
                                                        <td>{job.posted}</td>
                                                        <td>{job.recruiterStats.views.toLocaleString()}</td>
                                                        <td>{job.recruiterStats.applications}</td>
                                                        <td>
                                                            <span className={`status-badge ${getStatusBadge(job.status)}`}>
                                                                {job.status}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                                <button className="btn btn-ghost btn-sm">Edit</button>
                                                                <button className="btn btn-danger btn-sm">Close</button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'applications' && (
                                <Applications />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
