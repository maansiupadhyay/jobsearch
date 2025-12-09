// Job Details Component
const JobDetails = ({ job, onBack, userType, onApply }) => {
    const [showApplyModal, setShowApplyModal] = React.useState(false);
    const [applicationData, setApplicationData] = React.useState({
        name: '',
        email: '',
        phone: '',
        coverLetter: ''
    });

    const handleSubmitApplication = (e) => {
        e.preventDefault();
        onApply(job.id, applicationData);
        setShowApplyModal(false);
        setApplicationData({ name: '', email: '', phone: '', coverLetter: '' });
    };

    return (
        <div className="job-details-page">
            <div className="job-details-header">
                <div className="container">
                    <button className="back-btn" onClick={onBack}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                        </svg>
                        Back to Jobs
                    </button>

                    <div className="job-details-title-section">
                        <div className="job-details-logo">{job.companyLogo}</div>
                        <div className="job-details-info">
                            <h1>{job.title}</h1>
                            <p className="job-details-company">{job.company}</p>
                            <div className="job-details-meta">
                                <span className="job-details-meta-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                    </svg>
                                    {job.location}
                                </span>
                                <span className="job-details-meta-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4z" />
                                    </svg>
                                    {job.type}
                                </span>
                                <span className="job-details-meta-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                                        <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                                    </svg>
                                    {job.experience}
                                </span>
                                <span className="job-details-meta-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                                    </svg>
                                    {job.applicants} applicants
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="job-details-content">
                <div className="container">
                    <div className="job-details-grid">
                        <div className="job-description">
                            <h2>About This Role</h2>
                            <p>{job.description}</p>

                            <h2 style={{ marginTop: '32px' }}>Requirements</h2>
                            <ul>
                                {job.requirements.map((req, index) => (
                                    <li key={index}>{req}</li>
                                ))}
                            </ul>

                            <h2 style={{ marginTop: '32px' }}>Responsibilities</h2>
                            <ul>
                                {job.responsibilities.map((resp, index) => (
                                    <li key={index}>{resp}</li>
                                ))}
                            </ul>

                            <h2 style={{ marginTop: '32px' }}>Benefits</h2>
                            <ul>
                                {job.benefits.map((benefit, index) => (
                                    <li key={index}>{benefit}</li>
                                ))}
                            </ul>

                            <h2 style={{ marginTop: '32px' }}>Skills Required</h2>
                            <div className="job-tags" style={{ marginTop: '16px' }}>
                                {job.skills.map(skill => (
                                    <span key={skill} className="job-tag">{skill}</span>
                                ))}
                            </div>
                        </div>

                        <div className="job-sidebar">
                            <div className="apply-card">
                                <h3>Salary Range</h3>
                                <div className="salary-range">{job.salary}</div>
                                {userType === 'seeker' && (
                                    <button
                                        className="btn btn-primary apply-btn"
                                        onClick={() => setShowApplyModal(true)}
                                    >
                                        Apply Now
                                    </button>
                                )}
                            </div>

                            <div className="job-highlights">
                                <h3 style={{ marginBottom: '16px', fontWeight: 700 }}>Job Highlights</h3>

                                <div className="highlight-item">
                                    <div className="highlight-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="highlight-label">Employment Type</div>
                                        <div className="highlight-value">{job.type}</div>
                                    </div>
                                </div>

                                <div className="highlight-item">
                                    <div className="highlight-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                                            <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="highlight-label">Experience</div>
                                        <div className="highlight-value">{job.experience}</div>
                                    </div>
                                </div>

                                <div className="highlight-item">
                                    <div className="highlight-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="highlight-label">Category</div>
                                        <div className="highlight-value">{job.category}</div>
                                    </div>
                                </div>

                                <div className="highlight-item">
                                    <div className="highlight-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="highlight-label">Remote Work</div>
                                        <div className="highlight-value">{job.remote ? 'Available' : 'Not Available'}</div>
                                    </div>
                                </div>

                                <div className="highlight-item">
                                    <div className="highlight-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="highlight-label">Posted</div>
                                        <div className="highlight-value">{job.posted}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Apply Modal */}
            {showApplyModal && (
                <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3 className="modal-title">Apply for {job.title}</h3>
                            <button className="modal-close" onClick={() => setShowApplyModal(false)}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                                </svg>
                            </button>
                        </div>
                        <form onSubmit={handleSubmitApplication}>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label className="form-label">Full Name *</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        required
                                        value={applicationData.name}
                                        onChange={(e) => setApplicationData({ ...applicationData, name: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email Address *</label>
                                    <input
                                        type="email"
                                        className="form-input"
                                        required
                                        value={applicationData.email}
                                        onChange={(e) => setApplicationData({ ...applicationData, email: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Phone Number</label>
                                    <input
                                        type="tel"
                                        className="form-input"
                                        value={applicationData.phone}
                                        onChange={(e) => setApplicationData({ ...applicationData, phone: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Cover Letter</label>
                                    <textarea
                                        className="form-textarea"
                                        placeholder="Tell us why you're a great fit for this role..."
                                        value={applicationData.coverLetter}
                                        onChange={(e) => setApplicationData({ ...applicationData, coverLetter: e.target.value })}
                                    ></textarea>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowApplyModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Submit Application
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
