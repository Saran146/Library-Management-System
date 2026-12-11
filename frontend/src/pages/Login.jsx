
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, BookOpen, ArrowRight } from 'lucide-react'
import api from '../lib/axios'

function Login() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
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
      const response = await api.post('/api/auth/login', formData)
      const user = response.data.user

      localStorage.setItem('user', JSON.stringify(user))
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Login failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <style>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 35px;
          background: #f4f2ed;
          font-family: 'Inter', sans-serif;
        }

        .login-shell {
          width: 100%;
          max-width: 1120px;
          min-height: 650px;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          background: #fff;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 25px 80px rgba(39, 47, 35, 0.13);
        }

        .login-visual {
          position: relative;
          min-height: 650px;
          background-image:
            linear-gradient(180deg, rgba(16, 35, 27, 0.12), rgba(16, 35, 27, 0.88)),
            url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=85');
          background-size: cover;
          background-position: center;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 42px;
          color: white;
        }

        .login-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 21px;
          font-weight: 800;
          letter-spacing: 0.3px;
        }

        .login-brand-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          background: rgba(255,255,255,0.17);
          border: 1px solid rgba(255,255,255,0.35);
          border-radius: 13px;
        }

        .login-visual-content {
          max-width: 430px;
          padding-bottom: 15px;
        }

        .login-visual-content span {
          display: inline-block;
          padding: 8px 14px;
          border: 1px solid rgba(255,255,255,0.35);
          border-radius: 30px;
          background: rgba(255,255,255,0.12);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          margin-bottom: 20px;
        }

        .login-visual-content h1 {
          font-family: Georgia, serif;
          font-size: clamp(36px, 4vw, 53px);
          line-height: 1.13;
          font-weight: 600;
          margin: 0 0 18px;
        }

        .login-visual-content p {
          color: rgba(255,255,255,0.82);
          font-size: 14px;
          line-height: 1.9;
          max-width: 380px;
          margin: 0;
        }

        .login-visual-footer {
          color: rgba(255,255,255,0.7);
          font-size: 11px;
          letter-spacing: 0.5px;
        }

        .login-form-side {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 55px 58px;
        }

        .login-form-content {
          width: 100%;
          max-width: 370px;
        }

        .login-small-brand {
          display: none;
          align-items: center;
          gap: 9px;
          color: #254b38;
          font-weight: 800;
          margin-bottom: 35px;
        }

        .login-heading {
          color: #20392d;
          font-family: Georgia, serif;
          font-size: 37px;
          font-weight: 600;
          margin: 0 0 10px;
        }

        .login-subtitle {
          color: #858b84;
          font-size: 13px;
          line-height: 1.7;
          margin: 0 0 35px;
        }

        .login-field {
          margin-bottom: 22px;
        }

        .login-field label {
          display: block;
          color: #35463b;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .login-input-wrap {
          position: relative;
        }

        .login-input-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #89958b;
          width: 18px;
          height: 18px;
        }

        .login-input {
          width: 100%;
          height: 51px;
          box-sizing: border-box;
          border: 1px solid #e2e7e1;
          border-radius: 10px;
          background: #fafbf9;
          padding: 0 45px;
          color: #263b2e;
          font-size: 13px;
          outline: none;
          transition: 0.2s;
        }

        .login-input:focus {
          border-color: #52765c;
          background: white;
          box-shadow: 0 0 0 3px rgba(82,118,92,0.1);
        }

        .login-input::placeholder {
          color: #a9afa9;
        }

        .login-eye {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #89958b;
          cursor: pointer;
          display: flex;
          padding: 5px;
        }

        .login-error {
          background: #fff1f0;
          border: 1px solid #ffd9d6;
          color: #c43e36;
          padding: 12px 14px;
          border-radius: 9px;
          font-size: 12px;
          margin-bottom: 18px;
        }

        .login-submit {
          width: 100%;
          height: 52px;
          border: none;
          border-radius: 10px;
          background: #294d38;
          color: white;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: 0.2s;
          margin-top: 8px;
        }

        .login-submit:hover {
          background: #1d3c2a;
          transform: translateY(-1px);
          box-shadow: 0 8px 18px rgba(41,77,56,0.18);
        }

        .login-submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
        }

        .login-register {
          text-align: center;
          margin-top: 27px;
          color: #858b84;
          font-size: 12px;
        }

        .login-register a {
          color: #315b40;
          font-weight: 800;
          text-decoration: none;
          margin-left: 4px;
        }

        .login-register a:hover {
          text-decoration: underline;
        }

        .login-divider {
          height: 1px;
          background: #edf0eb;
          margin-top: 32px;
        }

        .login-bottom-note {
          text-align: center;
          color: #a1a69f;
          font-size: 10px;
          margin-top: 20px;
        }

        @media (max-width: 850px) {
          .login-page {
            padding: 20px;
          }

          .login-shell {
            max-width: 520px;
            grid-template-columns: 1fr;
          }

          .login-visual {
            min-height: 260px;
            padding: 25px 30px;
          }

          .login-visual-content {
            padding-top: 45px;
          }

          .login-visual-content h1 {
            font-size: 34px;
          }

          .login-visual-footer {
            display: none;
          }

          .login-form-side {
            padding: 40px 35px;
          }
        }

        @media (max-width: 480px) {
          .login-page {
            padding: 12px;
          }

          .login-shell {
            border-radius: 17px;
          }

          .login-visual {
            min-height: 220px;
            padding: 22px;
          }

          .login-visual-content {
            padding-top: 28px;
          }

          .login-visual-content h1 {
            font-size: 29px;
          }

          .login-visual-content p {
            font-size: 12px;
          }

          .login-form-side {
            padding: 35px 24px;
          }

          .login-heading {
            font-size: 32px;
          }
        }
      `}</style>

      <div className="login-shell">

        <div className="login-visual">
          <div className="login-brand">
            <div className="login-brand-icon">
              <BookOpen size={23} />
            </div>
            <span>LibraSpace</span>
          </div>

          <div className="login-visual-content">
            <span>YOUR WORLD OF KNOWLEDGE</span>
            <h1>Every book opens a new world.</h1>
            <p>
              Discover knowledge, explore stories, and manage
              your library experience in one beautiful space.
            </p>
          </div>

          <div className="login-visual-footer">
            © 2026 LibraSpace · Library Management System
          </div>
        </div>

        <div className="login-form-side">
          <div className="login-form-content">

            <div className="login-small-brand">
              <BookOpen size={23} />
              LibraSpace
            </div>

            <h2 className="login-heading">Welcome back!</h2>
            <p className="login-subtitle">
              Sign in to your account and continue your journey
              through knowledge.
            </p>

            <form onSubmit={handleSubmit}>

              <div className="login-field">
                <label htmlFor="login-email">EMAIL ADDRESS</label>
                <div className="login-input-wrap">
                  <Mail className="login-input-icon" />
                  <input
                    id="login-email"
                    className="login-input"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="login-field">
                <label htmlFor="login-password">PASSWORD</label>
                <div className="login-input-wrap">
                  <Lock className="login-input-icon" />
                  <input
                    id="login-password"
                    className="login-input"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    className="login-eye"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="login-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign In'}
                {!loading && <ArrowRight size={17} />}
              </button>

            </form>

            <div className="login-register">
              Don't have an account?
              <Link to="/register">Create account</Link>
            </div>

            <div className="login-divider" />

            <p className="login-bottom-note">
              Secure access to your LibraSpace library
            </p>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Login
