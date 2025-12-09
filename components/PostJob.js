// Post Job Component
const PostJob = ({ onJobPost, setCurrentPage }) => {
    const [formData, setFormData] = React.useState({
        title: '',
        company: 'Your Company',
        location: '',
        type: 'Full-time',
        remote: false,
        salaryMin: '',
        salaryMax: '',
        experience: '',
        category: 'Engineering',
        skills: '',
        description: '',
        requirements: '',
        responsibilities: '',
        benefits: ''
    });

    const [showSuccess, setShowSuccess] = React.useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const newJob = {
            id: Date.now(),
            ...formData,
            companyLogo: formData.company.split(' ').map(w => w[0]).join('').slice(0, 2),
            salary: `$${formData.salaryMin}K - $${formData.salaryMax}K`,
            salaryMin: parseInt(formData.salaryMin) * 1000,
            salaryMax: parseInt(formData.salaryMax) * 1000,
            skills: formData.skills.split(',').map(s => s.trim()),
            requirements: formData.requirements.split('\n').filter(r => r.trim()),
            responsibilities: formData.responsibilities.split('\n').filter(r => r.trim()),
            benefits: formData.benefits.split('\n').filter(b => b.trim()),
            posted: 'Just now',
            postedDate: new Date(),
            badge: 'new',
            applicants: 0,
            status: 'active'
        };
        onJobPost(newJob);
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setCurrentPage('dashboard');
        }, 2000);
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <div className="container">
                    <h1 className="dashboard-title">Post a New Job</h1>
                    <p className="dashboard-subtitle">Fill in the details below to create a new job listing</p>
                </div>
            </div>

            <div className="dashboard-content">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div className="dashboard-card">
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Job Title *</label>
                                <input type="text" name="title" className="form-input" required
                                    placeholder="e.g. Senior Frontend Developer"
                                    value={formData.title} onChange={handleChange} />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Location *</label>
                                    <select name="location" className="form-select" required value={formData.location} onChange={handleChange}>
                                        <option value="">Select Location</option>
                                        {locations.filter(l => l !== 'All Locations').map(loc => (
                                            <option key={loc} value={loc}>{loc}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Job Type *</label>
                                    <select name="type" className="form-select" required value={formData.type} onChange={handleChange}>
                                        {jobTypes.filter(t => t !== 'All Types').map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Category *</label>
                                    <select name="category" className="form-select" required value={formData.category} onChange={handleChange}>
                                        {categories.filter(c => c !== 'All Categories').map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Experience Required *</label>
                                    <input type="text" name="experience" className="form-input" required
                                        placeholder="e.g. 3+ years" value={formData.experience} onChange={handleChange} />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Salary Min (K) *</label>
                                    <input type="number" name="salaryMin" className="form-input" required
                                        placeholder="80" value={formData.salaryMin} onChange={handleChange} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Salary Max (K) *</label>
                                    <input type="number" name="salaryMax" className="form-input" required
                                        placeholder="120" value={formData.salaryMax} onChange={handleChange} />
                                </div>
                            </div>

                            <div className="form-group">
                                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                                    <input type="checkbox" name="remote" checked={formData.remote} onChange={handleChange}
                                        style={{ width: '18px', height: '18px' }} />
                                    <span className="form-label" style={{ marginBottom: 0 }}>Remote work available</span>
                                </label>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Skills (comma-separated) *</label>
                                <input type="text" name="skills" className="form-input" required
                                    placeholder="React, TypeScript, Node.js, GraphQL"
                                    value={formData.skills} onChange={handleChange} />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Job Description *</label>
                                <textarea name="description" className="form-textarea" required
                                    placeholder="Describe the role and what the candidate will be doing..."
                                    value={formData.description} onChange={handleChange}></textarea>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Requirements (one per line) *</label>
                                <textarea name="requirements" className="form-textarea" required
                                    placeholder="5+ years of experience&#10;Strong problem-solving skills&#10;..."
                                    value={formData.requirements} onChange={handleChange}></textarea>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Responsibilities (one per line) *</label>
                                <textarea name="responsibilities" className="form-textarea" required
                                    placeholder="Lead development projects&#10;Mentor junior developers&#10;..."
                                    value={formData.responsibilities} onChange={handleChange}></textarea>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Benefits (one per line)</label>
                                <textarea name="benefits" className="form-textarea"
                                    placeholder="Competitive salary&#10;Health insurance&#10;Remote work option"
                                    value={formData.benefits} onChange={handleChange}></textarea>
                            </div>

                            <div style={{ display: 'flex', gap: '16px', justifyContent: 'flex-end', marginTop: '32px' }}>
                                <button type="button" className="btn btn-secondary" onClick={() => setCurrentPage('dashboard')}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary btn-lg">
                                    Post Job
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {showSuccess && (
                <div className="toast-container">
                    <div className="toast toast-success">
                        <svg className="toast-icon" viewBox="0 0 24 24" fill="#10b981">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                        <span className="toast-message">Job posted successfully!</span>
                    </div>
                </div>
            )}
        </div>
    );
};
