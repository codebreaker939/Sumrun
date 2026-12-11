import React, { useEffect, useState } from 'react';
import { LogOut, Plus, Trash2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { api } from '../services/api.js';

export default function AdminPage({ onCompanyUpdated }) {
  const [admin, setAdmin] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState('projects');
  const [overview, setOverview] = useState(null);
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [clients, setClients] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [company, setCompany] = useState(null);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  // Quick-add form states
  const [newProject, setNewProject] = useState({
    projectCode: '',
    title: '',
    location: '',
    state: '',
    status: 'Ongoing',
    sector: 'Railway Infrastructure & Civil Works',
    workPackagesText: '',
    summary: '',
    coverImage: '/images/mukerian-building.jpg'
  });

  const [newClient, setNewClient] = useState({
    name: '',
    category: 'Railway Sector',
    region: '',
    relationshipType: '',
    scopeText: '',
    description: ''
  });

  const loadAll = async () => {
    try {
      const [ov, pr, sr, cl, inq, comp] = await Promise.all([
        api.getAdminOverview(),
        api.getProjects(),
        api.getServices(),
        api.getClientele(),
        api.getInquiries(),
        api.getCompany()
      ]);
      setOverview(ov);
      setProjects(pr);
      setServices(sr);
      setClients(cl);
      setInquiries(inq);
      setCompany(comp);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('sumrun_admin_token');
    if (!token) {
      setCheckingAuth(false);
      return;
    }
    api
      .getMe()
      .then((res) => {
        setAdmin(res.admin);
        return loadAll();
      })
      .catch(() => {
        localStorage.removeItem('sumrun_admin_token');
      })
      .finally(() => setCheckingAuth(false));
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await api.login(loginForm);
      localStorage.setItem('sumrun_admin_token', res.token);
      setAdmin(res.admin);
      await loadAll();
    } catch (err) {
      setAuthError(err.message || 'Login failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('sumrun_admin_token');
    setAdmin(null);
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    setNotice('');
    setError('');
    try {
      const workPackages = newProject.workPackagesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      await api.createProject({
        projectCode: newProject.projectCode,
        title: newProject.title,
        location: newProject.location,
        state: newProject.state,
        status: newProject.status,
        sector: newProject.sector,
        workPackages,
        workPackagesCount: workPackages.length,
        summary: newProject.summary,
        coverImage: newProject.coverImage || '/images/mukerian-building.jpg'
      });
      setNewProject({
        projectCode: '',
        title: '',
        location: '',
        state: '',
        status: 'Ongoing',
        sector: 'Railway Infrastructure & Civil Works',
        workPackagesText: '',
        summary: '',
        coverImage: '/images/mukerian-building.jpg'
      });
      setNotice('Project record added to MongoDB.');
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteProject = async (id) => {
    setNotice('');
    setError('');
    try {
      await api.deleteProject(id);
      setNotice('Project deleted.');
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAddClient = async (e) => {
    e.preventDefault();
    setNotice('');
    setError('');
    try {
      await api.createClient({
        name: newClient.name,
        category: newClient.category,
        region: newClient.region,
        relationshipType: newClient.relationshipType,
        scopeDelivered: newClient.scopeText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        description: newClient.description
      });
      setNewClient({
        name: '',
        category: 'Railway Sector',
        region: '',
        relationshipType: '',
        scopeText: '',
        description: ''
      });
      setNotice('Client entry added to MongoDB.');
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteClient = async (id) => {
    try {
      await api.deleteClient(id);
      setNotice('Client entry removed.');
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleInquiryStatus = async (id, status) => {
    try {
      await api.updateInquiryStatus(id, status);
      setNotice(`Inquiry marked as ${status}.`);
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setNotice('');
    setError('');
    try {
      await api.updateCompany({
        tagline: company.tagline,
        aboutSummary: company.aboutSummary,
        contact: company.contact,
        workforce: company.workforce
      });
      setNotice('Company profile & workforce details updated.');
      if (onCompanyUpdated) onCompanyUpdated();
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  if (checkingAuth) {
    return <div className="loading-box">Verifying admin session...</div>;
  }

  if (!admin) {
    return (
      <>
        <PageHeader
          eyebrow="Content Management"
          title="Admin CMS Login"
          subtitle="Manage Sumrun Infratech projects, services, clientele, workforce records, and incoming inquiries."
          breadcrumbLabel="Admin"
        />
        <section className="section">
          <div className="container" style={{ maxWidth: '480px' }}>
            <div className="form-box">
              <h2 style={{ fontSize: '1.45rem', marginBottom: '0.4rem' }}>Sign In</h2>
              <p className="prose-body" style={{ fontSize: '0.88rem', marginBottom: '1.25rem' }}>
                Authorized Sumrun Infratech personnel only.
              </p>
              {authError && <div className="alert alert-error">{authError}</div>}
              <form onSubmit={handleLogin}>
                <div className="field">
                  <label htmlFor="admin-email">Email</label>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    placeholder="admin@sumruninfra.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="admin-password">Password</label>
                  <input
                    id="admin-password"
                    type="password"
                    required
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="Enter password"
                  />
                </div>
                <button type="submit" className="btn btn-dark" style={{ width: '100%', justifyContent: 'center' }}>
                  Sign In to CMS
                </button>
              </form>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="MERN Dynamic CMS"
        title="Sumrun Infratech Admin Console"
        subtitle={`Signed in as ${admin.email}. All changes persist directly to MongoDB and reflect live across the website.`}
        breadcrumbLabel="Admin Console"
      />

      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem',
              gap: '1rem',
              flexWrap: 'wrap'
            }}
          >
            <h2 style={{ fontSize: '1.4rem' }}>Database Overview</h2>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
              <LogOut size={14} /> Sign Out
            </button>
          </div>

          {overview && (
            <div className="admin-stats-grid">
              <div className="admin-stat-card">
                <div className="admin-stat-num">{overview.projectsCount}</div>
                <div className="admin-stat-label">Projects in MongoDB</div>
              </div>
              <div className="admin-stat-card">
                <div className="admin-stat-num">{overview.servicesCount}</div>
                <div className="admin-stat-label">Core Services</div>
              </div>
              <div className="admin-stat-card">
                <div className="admin-stat-num">{overview.clientsCount}</div>
                <div className="admin-stat-label">Clientele Entries</div>
              </div>
              <div className="admin-stat-card">
                <div className="admin-stat-num">
                  {overview.inquiriesCount} ({overview.newInquiriesCount} New)
                </div>
                <div className="admin-stat-label">Contact Inquiries</div>
              </div>
            </div>
          )}

          {notice && <div className="alert alert-success">{notice}</div>}
          {error && <div className="alert alert-error">{error}</div>}

          <div className="admin-tabs">
            {[
              { key: 'projects', label: `Projects (${projects.length})` },
              { key: 'clientele', label: `Clientele (${clients.length})` },
              { key: 'inquiries', label: `Inquiries (${inquiries.length})` },
              { key: 'services', label: `Services (${services.length})` },
              { key: 'profile', label: 'Company Profile' }
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                className={`admin-tab${tab === item.key ? ' active' : ''}`}
                onClick={() => setTab(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Projects Tab */}
          {tab === 'projects' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="data-table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Code</th>
                      <th>Project Title</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Packages</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((p) => (
                      <tr key={p._id}>
                        <td className="mono">{p.projectCode}</td>
                        <td><strong>{p.title}</strong></td>
                        <td>{p.location}, {p.state}</td>
                        <td>{p.status}</td>
                        <td>{p.workPackages.join(', ')}</td>
                        <td>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDeleteProject(p._id)}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="form-box">
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
                  <Plus size={16} style={{ verticalAlign: 'middle' }} /> Add New Project
                </h3>
                <form onSubmit={handleAddProject}>
                  <div className="form-grid-2">
                    <div className="field">
                      <label>Project Code *</label>
                      <input
                        required
                        value={newProject.projectCode}
                        onChange={(e) => setNewProject({ ...newProject, projectCode: e.target.value })}
                        placeholder="e.g. SIPL-UP-03"
                      />
                    </div>
                    <div className="field">
                      <label>Project Title *</label>
                      <input
                        required
                        value={newProject.title}
                        onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                        placeholder="e.g. Varanasi Station Platform Works"
                      />
                    </div>
                  </div>
                  <div className="form-grid-2">
                    <div className="field">
                      <label>City / Site Location *</label>
                      <input
                        required
                        value={newProject.location}
                        onChange={(e) => setNewProject({ ...newProject, location: e.target.value })}
                        placeholder="e.g. Varanasi"
                      />
                    </div>
                    <div className="field">
                      <label>State *</label>
                      <input
                        required
                        value={newProject.state}
                        onChange={(e) => setNewProject({ ...newProject, state: e.target.value })}
                        placeholder="e.g. Uttar Pradesh"
                      />
                    </div>
                  </div>
                  <div className="form-grid-2">
                    <div className="field">
                      <label>Status</label>
                      <select
                        value={newProject.status}
                        onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
                      >
                        <option value="Ongoing">Ongoing</option>
                        <option value="Completed">Completed</option>
                        <option value="Upcoming">Upcoming</option>
                      </select>
                    </div>
                    <div className="field">
                      <label>Cover Image Path</label>
                      <input
                        value={newProject.coverImage}
                        onChange={(e) => setNewProject({ ...newProject, coverImage: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label>Work Packages (comma-separated) *</label>
                    <input
                      required
                      value={newProject.workPackagesText}
                      onChange={(e) => setNewProject({ ...newProject, workPackagesText: e.target.value })}
                      placeholder="Station Buildings, RCC Road, Retaining Wall"
                    />
                  </div>
                  <div className="field">
                    <label>Project Summary *</label>
                    <textarea
                      rows="3"
                      required
                      value={newProject.summary}
                      onChange={(e) => setNewProject({ ...newProject, summary: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Save Project to Database
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Clientele Tab */}
          {tab === 'clientele' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="data-table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Client / Sector Name</th>
                      <th>Category</th>
                      <th>Region</th>
                      <th>Relationship</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((c) => (
                      <tr key={c._id}>
                        <td><strong>{c.name}</strong></td>
                        <td>{c.category}</td>
                        <td>{c.region}</td>
                        <td>{c.relationshipType}</td>
                        <td>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDeleteClient(c._id)}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="form-box">
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Add Clientele Record</h3>
                <form onSubmit={handleAddClient}>
                  <div className="form-grid-2">
                    <div className="field">
                      <label>Client / Sector Name *</label>
                      <input
                        required
                        value={newClient.name}
                        onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                      />
                    </div>
                    <div className="field">
                      <label>Category *</label>
                      <select
                        value={newClient.category}
                        onChange={(e) => setNewClient({ ...newClient, category: e.target.value })}
                      >
                        <option value="Railway Sector">Railway Sector</option>
                        <option value="Parent Group">Parent Group</option>
                        <option value="Civil & Structural">Civil &amp; Structural</option>
                        <option value="Industrial & Power">Industrial &amp; Power</option>
                        <option value="Public Infrastructure">Public Infrastructure</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-grid-2">
                    <div className="field">
                      <label>Region *</label>
                      <input
                        required
                        value={newClient.region}
                        onChange={(e) => setNewClient({ ...newClient, region: e.target.value })}
                      />
                    </div>
                    <div className="field">
                      <label>Relationship Type *</label>
                      <input
                        required
                        value={newClient.relationshipType}
                        onChange={(e) =>
                          setNewClient({ ...newClient, relationshipType: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label>Scope Delivered (comma-separated)</label>
                    <input
                      value={newClient.scopeText}
                      onChange={(e) => setNewClient({ ...newClient, scopeText: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label>Description *</label>
                    <textarea
                      rows="3"
                      required
                      value={newClient.description}
                      onChange={(e) => setNewClient({ ...newClient, description: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Save Client Entry
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Inquiries Tab */}
          {tab === 'inquiries' && (
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Submitted</th>
                    <th>Contact</th>
                    <th>Service &amp; Location</th>
                    <th>Message</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.length === 0 ? (
                    <tr>
                      <td colSpan="5" style={{ textAlign: 'center', color: 'var(--ink-muted)' }}>
                        No inquiries submitted yet.
                      </td>
                    </tr>
                  ) : (
                    inquiries.map((inq) => (
                      <tr key={inq._id}>
                        <td className="mono" style={{ fontSize: '0.78rem' }}>
                          {new Date(inq.createdAt).toLocaleDateString()}
                        </td>
                        <td>
                          <strong>{inq.fullName}</strong>
                          {inq.organization ? <div>{inq.organization}</div> : null}
                          <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                            {inq.phone} &bull; {inq.email}
                          </div>
                        </td>
                        <td>
                          <div>{inq.serviceInterest}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                            {inq.projectLocation || '—'}
                          </div>
                        </td>
                        <td style={{ maxWidth: '300px' }}>{inq.message}</td>
                        <td>
                          <select
                            value={inq.status}
                            onChange={(e) => handleInquiryStatus(inq._id, e.target.value)}
                            style={{ padding: '0.35rem 0.5rem', border: '1px solid var(--border-strong)' }}
                          >
                            <option value="New">New</option>
                            <option value="Reviewed">Reviewed</option>
                            <option value="Contacted">Contacted</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Services Tab */}
          {tab === 'services' && (
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Service Title</th>
                    <th>Deliverables</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((s) => (
                    <tr key={s._id}>
                      <td className="mono">{s.code}</td>
                      <td><strong>{s.title}</strong></td>
                      <td>{s.deliverables.join(' • ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Profile Tab */}
          {tab === 'profile' && company && (
            <div className="form-box">
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
                Update Company Contact &amp; Workforce Details
              </h3>
              <form onSubmit={handleSaveProfile}>
                <div className="form-grid-2">
                  <div className="field">
                    <label>Tagline</label>
                    <input
                      value={company.tagline}
                      onChange={(e) => setCompany({ ...company, tagline: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label>Total Workforce</label>
                    <input
                      type="number"
                      value={company.workforce?.total || 0}
                      onChange={(e) =>
                        setCompany({
                          ...company,
                          workforce: { ...company.workforce, total: Number(e.target.value) }
                        })
                      }
                    />
                  </div>
                </div>
                <div className="form-grid-2">
                  <div className="field">
                    <label>Phone</label>
                    <input
                      value={company.contact?.phone || ''}
                      onChange={(e) =>
                        setCompany({
                          ...company,
                          contact: { ...company.contact, phone: e.target.value }
                        })
                      }
                    />
                  </div>
                  <div className="field">
                    <label>Email</label>
                    <input
                      value={company.contact?.email || ''}
                      onChange={(e) =>
                        setCompany({
                          ...company,
                          contact: { ...company.contact, email: e.target.value }
                        })
                      }
                    />
                  </div>
                </div>
                <div className="field">
                  <label>Office Address</label>
                  <input
                    value={company.contact?.address || ''}
                    onChange={(e) =>
                      setCompany({
                        ...company,
                        contact: { ...company.contact, address: e.target.value }
                      })
                    }
                  />
                </div>
                <div className="field">
                  <label>About Summary</label>
                  <textarea
                    rows="3"
                    value={company.aboutSummary}
                    onChange={(e) => setCompany({ ...company, aboutSummary: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Save Company Profile
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

