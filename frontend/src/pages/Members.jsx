
import React, { useEffect, useMemo, useState } from 'react'
import {
  Users,
  Search,
  UserRound,
  Mail,
  ShieldCheck,
  BookOpen,
  RefreshCw
} from 'lucide-react'
import api from '../lib/axios'

const Members = () => {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  const fetchMembers = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await api.get('/api/auth/members')
      setMembers(Array.isArray(response.data) ? response.data : [])
    } catch (error) {
      setError(
        error.response?.data?.message || 'Unable to load members.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMembers()
  }, [])

  const filteredMembers = useMemo(() => {
    const searchText = search.toLowerCase().trim()

    if (!searchText) return members

    return members.filter((member) =>
      `${member.name || ''} ${member.email || ''} ${member.role || ''} ${member._id || ''}`
        .toLowerCase()
        .includes(searchText)
    )
  }, [members, search])

  const getInitials = (name) => {
    return (name || 'M')
      .trim()
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('')
  }

  return (
    <div className="mb-page">
      <style>{`
        .mb-page {
          padding: 30px;
          color: #253a2e;
          font-family: 'Inter', sans-serif;
          min-height: 100%;
        }

        .mb-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 28px;
        }

        .mb-eyebrow {
          color: #738b76;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.8px;
          margin-bottom: 9px;
        }

        .mb-title {
          font-family: Georgia, serif;
          font-size: 34px;
          font-weight: 600;
          color: #20392d;
          margin: 0;
        }

        .mb-subtitle {
          color: #899188;
          font-size: 13px;
          margin-top: 9px;
        }

        .mb-refresh {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #294d38;
          color: white;
          border: none;
          border-radius: 9px;
          padding: 12px 17px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.2s;
        }

        .mb-refresh:hover {
          background: #1d3c2a;
        }

        .mb-refresh:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .mb-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 27px;
        }

        .mb-stat {
          display: flex;
          align-items: center;
          gap: 16px;
          background: white;
          border: 1px solid #e9ece5;
          border-radius: 13px;
          padding: 21px;
          box-shadow: 0 4px 15px rgba(35,55,40,0.035);
        }

        .mb-stat-icon {
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border-radius: 12px;
          background: #edf4ed;
          color: #426b4d;
        }

        .mb-stat-label {
          color: #8a9489;
          font-size: 11px;
          font-weight: 600;
          margin-bottom: 7px;
        }

        .mb-stat-value {
          font-size: 25px;
          font-weight: 800;
          color: #263d30;
          line-height: 1;
        }

        .mb-panel {
          background: white;
          border: 1px solid #e9ece5;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 4px 18px rgba(35,55,40,0.035);
        }

        .mb-panel-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          padding: 23px 24px;
          border-bottom: 1px solid #edf0eb;
        }

        .mb-panel-heading {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .mb-panel-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          background: #f0f5ef;
          color: #426b4d;
        }

        .mb-panel-heading h2 {
          margin: 0;
          font-size: 15px;
          color: #2b4132;
          font-weight: 800;
        }

        .mb-panel-heading p {
          margin: 5px 0 0;
          font-size: 11px;
          color: #939b92;
        }

        .mb-search {
          position: relative;
          width: 270px;
          max-width: 100%;
        }

        .mb-search svg {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #929b91;
        }

        .mb-search input {
          width: 100%;
          height: 40px;
          box-sizing: border-box;
          border: 1px solid #e4e9e1;
          background: #fafbf9;
          border-radius: 8px;
          padding: 0 12px 0 38px;
          font-size: 12px;
          outline: none;
          color: #304334;
        }

        .mb-search input:focus {
          border-color: #6d9272;
          box-shadow: 0 0 0 3px rgba(82,118,92,0.08);
        }

        .mb-table-wrap {
          width: 100%;
          overflow-x: auto;
        }

        .mb-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 650px;
        }

        .mb-table th {
          background: #f8faf7;
          color: #899488;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.8px;
          text-align: left;
          padding: 15px 23px;
          white-space: nowrap;
        }

        .mb-table td {
          padding: 17px 23px;
          border-bottom: 1px solid #f0f2ee;
          color: #58665a;
          font-size: 12px;
        }

        .mb-table tbody tr:hover {
          background: #fbfcfa;
        }

        .mb-table tbody tr:last-child td {
          border-bottom: none;
        }

        .mb-id {
          color: #879487;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .mb-person {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 150px;
        }

        .mb-avatar {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #e8f0e7;
          color: #365d40;
          font-size: 12px;
          font-weight: 800;
          flex-shrink: 0;
        }

        .mb-person-name {
          color: #2b4031;
          font-weight: 700;
          font-size: 12px;
        }

        .mb-email {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #7d897e;
        }

        .mb-role {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 11px;
          border-radius: 20px;
          background: #edf4ed;
          color: #416b49;
          font-size: 10px;
          font-weight: 800;
          text-transform: capitalize;
        }

        .mb-empty {
          padding: 55px 20px !important;
          text-align: center;
          color: #929b91 !important;
        }

        .mb-empty-icon {
          display: block;
          margin: 0 auto 12px;
          color: #a4b4a4;
        }

        .mb-count {
          color: #849184;
          font-size: 11px;
          padding: 15px 24px;
          border-top: 1px solid #edf0eb;
        }

        .mb-error {
          padding: 30px;
          text-align: center;
          color: #c43e36;
          font-size: 13px;
        }

        @media (max-width: 750px) {
          .mb-page {
            padding: 20px;
          }

          .mb-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .mb-header {
            flex-direction: column;
          }
        }

        @media (max-width: 480px) {
          .mb-page {
            padding: 14px;
          }

          .mb-title {
            font-size: 28px;
          }

          .mb-stats {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .mb-panel-top {
            padding: 18px;
          }

          .mb-search {
            width: 100%;
          }
        }
      `}</style>

      <div className="mb-header">
        <div>
          <div className="mb-eyebrow">LIBRARY MANAGEMENT</div>
          <h1 className="mb-title">Library Members</h1>
          <p className="mb-subtitle">
            Manage and view all registered library members.
          </p>
        </div>

        <button
          className="mb-refresh"
          onClick={fetchMembers}
          disabled={loading}
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      <div className="mb-stats">
        <div className="mb-stat">
          <div className="mb-stat-icon">
            <Users size={23} />
          </div>
          <div>
            <div className="mb-stat-label">TOTAL MEMBERS</div>
            <div className="mb-stat-value">{members.length}</div>
          </div>
        </div>

        <div className="mb-stat">
          <div className="mb-stat-icon">
            <ShieldCheck size={23} />
          </div>
          <div>
            <div className="mb-stat-label">ADMINISTRATORS</div>
            <div className="mb-stat-value">
              {members.filter(m => String(m.role || '').toLowerCase() === 'admin').length}
            </div>
          </div>
        </div>

        <div className="mb-stat">
          <div className="mb-stat-icon">
            <BookOpen size={23} />
          </div>
          <div>
            <div className="mb-stat-label">REGISTERED USERS</div>
            <div className="mb-stat-value">
              {members.filter(m => String(m.role || '').toLowerCase() !== 'admin').length}
            </div>
          </div>
        </div>
      </div>

      <div className="mb-panel">
        <div className="mb-panel-top">
          <div className="mb-panel-heading">
            <div className="mb-panel-icon">
              <UserRound size={19} />
            </div>
            <div>
              <h2>Member Directory</h2>
              <p>All registered accounts and their details</p>
            </div>
          </div>

          <div className="mb-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search name, email or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="mb-empty">Loading members...</div>
        ) : error ? (
          <div className="mb-error">{error}</div>
        ) : (
          <>
            <div className="mb-table-wrap">
              <table className="mb-table">
                <thead>
                  <tr>
                    <th>MEMBER ID</th>
                    <th>MEMBER DETAILS</th>
                    <th>EMAIL ADDRESS</th>
                    <th>ACCOUNT ROLE</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredMembers.length > 0 ? (
                    filteredMembers.map((member) => (
                      <tr key={member._id}>
                        <td>
                          <span className="mb-id">
                            #{member._id?.slice(-6).toUpperCase()}
                          </span>
                        </td>

                        <td>
                          <div className="mb-person">
                            <div className="mb-avatar">
                              {getInitials(member.name)}
                            </div>
                            <span className="mb-person-name">
                              {member.name || 'Unnamed Member'}
                            </span>
                          </div>
                        </td>

                        <td>
                          <div className="mb-email">
                            <Mail size={14} />
                            {member.email || 'No email'}
                          </div>
                        </td>

                        <td>
                          <span className="mb-role">
                            <ShieldCheck size={13} />
                            {member.role || 'Member'}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="mb-empty">
                        <Users size={30} className="mb-empty-icon" />
                        {search
                          ? 'No members match your search.'
                          : 'No members registered yet.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="mb-count">
              Showing {filteredMembers.length} of {members.length} members
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Members
