// Applications Component (for Recruiter)
const Applications = () => {
    const [applications, setApplications] = React.useState(applicationsDatabase);
    const [filter, setFilter] = React.useState('all');

    const filteredApps = filter === 'all'
        ? applications
        : applications.filter(app => app.status === filter);

    const updateStatus = (appId, newStatus) => {
        setApplications(prev => prev.map(app =>
            app.id === appId ? { ...app, status: newStatus } : app
        ));
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'pending': return 'status-pending';
            case 'reviewed': return 'status-reviewed';
            case 'accepted': return 'status-accepted';
            case 'rejected': return 'status-rejected';
            default: return '';
        }
    };

    return (
        <div className="dashboard-card">
            <div className="dashboard-card-header">
                <h2 className="dashboard-card-title">All Applications</h2>
                <div style={{ display: 'flex', gap: '8px' }}>
                    {['all', 'pending', 'reviewed', 'accepted', 'rejected'].map(status => (
                        <button key={status}
                            className={`btn btn-sm ${filter === status ? 'btn-primary' : 'btn-ghost'}`}
                            onClick={() => setFilter(status)}>
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {filteredApps.length > 0 ? (
                filteredApps.map((app) => {
                    const job = jobsDatabase.find(j => j.id === app.jobId);
                    return (
                        <div key={app.id} className="application-card" style={{
                            padding: '20px',
                            marginBottom: '12px',
                            borderRadius: '12px'
                        }}>
                            <div className="applicant-avatar">
                                {app.applicantName.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="applicant-info" style={{ flex: 1 }}>
                                <div className="applicant-name" style={{ fontSize: '16px' }}>{app.applicantName}</div>
                                <div className="applicant-details">{app.email}</div>
                                <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>
                                    Applied for: <strong>{job?.title}</strong>
                                </div>
                            </div>
                            <span className={`status-badge ${getStatusBadge(app.status)}`}>
                                {app.status}
                            </span>
                            <div className="application-actions" style={{ marginLeft: '16px' }}>
                                {app.status === 'pending' && (
                                    <>
                                        <button className="btn btn-sm btn-ghost" onClick={() => updateStatus(app.id, 'reviewed')}>
                                            Review
                                        </button>
                                        <button className="btn btn-sm btn-success" onClick={() => updateStatus(app.id, 'accepted')}>
                                            Accept
                                        </button>
                                        <button className="btn btn-sm btn-danger" onClick={() => updateStatus(app.id, 'rejected')}>
                                            Reject
                                        </button>
                                    </>
                                )}
                                {app.status === 'reviewed' && (
                                    <>
                                        <button className="btn btn-sm btn-success" onClick={() => updateStatus(app.id, 'accepted')}>
                                            Accept
                                        </button>
                                        <button className="btn btn-sm btn-danger" onClick={() => updateStatus(app.id, 'rejected')}>
                                            Reject
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })
            ) : (
                <div className="empty-state">
                    <div className="empty-state-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                        </svg>
                    </div>
                    <h3 className="empty-state-title">No Applications Found</h3>
                    <p className="empty-state-description">No applications match the current filter.</p>
                </div>
            )}
        </div>
    );
};
