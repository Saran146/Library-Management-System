
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  BookOpen,
  ArrowRight,
  LibraryBig,
  ShieldCheck
} from 'lucide-react'
import api from '../lib/axios'

function Register() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await api.post('/api/auth/register', formData)
      navigate('/login', { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Registration failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="reg-page">
      <div className="reg-decoration reg-decoration-one"></div>
      <div className="reg-decoration reg-decoration-two"></div>

      <div className="reg-container">

        <div className="reg-brand">
          <div className="reg-brand-icon">
            <LibraryBig size={27} />
          </div>
          <span>LIBRA<span>SPACE</span></span>
        </div>

        <div className="reg-card">

          <div className="reg-card-header">
            <div className="reg-main-icon">
              <BookOpen size={27} />
            </div>

            <span className="reg-welcome">WELCOME TO LIBRASPACE</span>

            <h1>Create Your Account</h1>

            <p>
              Join our library community and explore your reading journey.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="reg-form">

            <div className="reg-field">
              <label>Full Name</label>

              <div className="reg-input-wrap">
                <UserRound size={19} />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                />
              </div>
            </div>

            <div className="reg-field">
              <label>Email Address</label>

              <div className="reg-input-wrap">
                <Mail size={19} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="reg-field">
              <label>Password</label>

              <div className="reg-input-wrap">
                <LockKeyhole size={19} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 characters"
                  minLength={6}
                  required
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="reg-eye"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="reg-security">
              <ShieldCheck size={17} />
              <span>Your account information is securely handled.</span>
            </div>

            {error && (
              <div className="reg-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="reg-submit"
            >
              {loading ? (
                'Creating Account...'
              ) : (
                <>
                  Create Account
                  <ArrowRight size={19} />
                </>
              )}
            </button>

          </form>

          <div className="reg-divider">
            <span>ALREADY A MEMBER?</span>
          </div>

          <p className="reg-login-text">
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </p>

        </div>

        <p className="reg-footer">
          © {new Date().getFullYear()} LibraSpace · Your world of knowledge
        </p>

      </div>

      <style>{`
        .reg-page {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          background: #f5f4e9;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 35px 18px;
          font-family: Inter, sans-serif;
        }

        .reg-decoration {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }

        .reg-decoration-one {
          width: 430px;
          height: 430px;
          background: #e4ecdf;
          top: -190px;
          right: -100px;
        }

        .reg-decoration-two {
          width: 350px;
          height: 350px;
          background: #e8e9d9;
          bottom: -190px;
          left: -100px;
        }

        .reg-container {
          width: 100%;
          max-width: 460px;
          position: relative;
          z-index: 1;
        }

        .reg-brand {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 22px;
          color: #244c38;
          font-size: 21px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .reg-brand > span > span {
          color: #a58a52;
        }

        .reg-brand-icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: #245b42;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .reg-card {
          width: 100%;
          padding: 36px 38px;
          border: 1px solid #e7e4d7;
          border-radius: 20px;
          background: #fffdf7;
          box-shadow: 0 18px 55px rgba(34, 70, 49, 0.10);
        }

        .reg-card-header {
          text-align: center;
          margin-bottom: 28px;
        }

        .reg-main-icon {
          width: 55px;
          height: 55px;
          margin: 0 auto 17px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          color: #245b42;
          background: #e8f0e9;
        }

        .reg-welcome {
          color: #9b895d;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .reg-card-header h1 {
          margin-top: 9px;
          color: #234b38;
          font-size: 27px;
          font-weight: 800;
          letter-spacing: -0.7px;
        }

        .reg-card-header p {
          margin-top: 8px;
          color: #85877e;
          font-size: 12px;
          line-height: 1.6;
        }

        .reg-form {
          display: flex;
          flex-direction: column;
          gap: 19px;
        }

        .reg-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .reg-field label {
          color: #344b3d;
          font-size: 12px;
          font-weight: 700;
        }

        .reg-input-wrap {
          height: 49px;
          width: 100%;
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 0 14px;
          border: 1px solid #dedfd5;
          border-radius: 10px;
          background: #ffffff;
          color: #829084;
          transition: 0.2s ease;
        }

        .reg-input-wrap:focus-within {
          border-color: #397553;
          box-shadow: 0 0 0 3px rgba(57, 117, 83, 0.10);
        }

        .reg-input-wrap input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: #263b30;
          font-size: 12px;
        }

        .reg-input-wrap input::placeholder {
          color: #a8ada5;
        }

        .reg-eye {
          border: none;
          background: transparent;
          color: #7d897e;
          display: flex;
          cursor: pointer;
          padding: 3px;
        }

        .reg-security {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #748477;
          font-size: 10px;
        }

        .reg-security svg {
          color: #397553;
          flex-shrink: 0;
        }

        .reg-error {
          padding: 11px 13px;
          border-radius: 8px;
          background: #fff0ed;
          color: #a42e2e;
          font-size: 12px;
        }

        .reg-submit {
          width: 100%;
          height: 49px;
          border: none;
          border-radius: 10px;
          background: #245b42;
          color: white;
          font-size: 13px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          transition: 0.2s ease;
          box-shadow: 0 5px 13px rgba(36, 91, 66, 0.16);
        }

        .reg-submit:hover {
          background: #194832;
          transform: translateY(-1px);
        }

        .reg-submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
        }

        .reg-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 25px 0 16px;
        }

        .reg-divider::before,
        .reg-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #e9e7dc;
        }

        .reg-divider span {
          color: #a1a195;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .reg-login-text {
          color: #777d73;
          font-size: 12px;
          text-align: center;
        }

        .reg-login-text a {
          color: #245b42;
          font-weight: 800;
          text-decoration: none;
        }

        .reg-login-text a:hover {
          text-decoration: underline;
        }

        .reg-footer {
          margin-top: 22px;
          color: #929589;
          font-size: 10px;
          text-align: center;
        }

        @media (max-width: 480px) {
          .reg-card {
            padding: 29px 21px;
          }

          .reg-card-header h1 {
            font-size: 24px;
          }
        }
      `}</style>
    </div>
  )
}

export default Register
