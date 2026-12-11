
import React from 'react'
import WorkspaceChat from '../components/WorkspaceChat'
import {
  MessagesSquare,
  Users,
  Radio,
  ShieldCheck
} from 'lucide-react'

const Workspace = () => {
  return (
    <div className="page-container workspace-page">

      <style>{`
        .workspace-page {
          padding: 28px;
          min-height: 100vh;
          background: #f7f8f3;
          color: #183d32;
        }

        .ws-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 26px;
          flex-wrap: wrap;
        }

        .ws-heading {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .ws-main-icon {
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: #e4eee7;
          color: #245b46;
        }

        .ws-heading h1 {
          font-size: 27px;
          font-weight: 800;
          letter-spacing: -0.7px;
          color: #183d32;
          margin: 0;
        }

        .ws-heading p {
          color: #84918a;
          font-size: 13px;
          margin-top: 5px;
        }

        .ws-live {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 15px;
          background: #e8f3e9;
          color: #34764c;
          border: 1px solid #d5e8d8;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 700;
        }

        .ws-live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #45a66a;
          box-shadow: 0 0 0 4px #d5eadb;
        }

        .ws-info-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }

        .ws-info-card {
          background: #fff;
          border: 1px solid #e8ece5;
          border-radius: 16px;
          padding: 17px 19px;
          display: flex;
          align-items: center;
          gap: 13px;
          box-shadow: 0 3px 12px rgba(28, 59, 43, 0.035);
        }

        .ws-info-icon {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #edf4ed;
          color: #32654c;
        }

        .ws-info-card h3 {
          color: #7c8981;
          font-size: 11px;
          font-weight: 600;
          margin: 0 0 5px;
        }

        .ws-info-card p {
          color: #214b3a;
          font-size: 14px;
          font-weight: 750;
          margin: 0;
        }

        .ws-chat-wrapper {
          background: #fff;
          border: 1px solid #e8ece5;
          border-radius: 20px;
          padding: 20px;
          min-height: 480px;
          box-shadow: 0 5px 22px rgba(28, 59, 43, 0.045);
        }

        .ws-chat-title {
          display: flex;
          align-items: center;
          gap: 10px;
          padding-bottom: 17px;
          margin-bottom: 18px;
          border-bottom: 1px solid #edf0eb;
        }

        .ws-chat-title h2 {
          font-size: 16px;
          font-weight: 750;
          color: #214b3a;
          margin: 0;
        }

        .ws-chat-title p {
          font-size: 11px;
          color: #929d95;
          margin-top: 4px;
        }

        @media (max-width: 700px) {
          .workspace-page {
            padding: 16px;
          }

          .ws-info-grid {
            grid-template-columns: 1fr;
          }

          .ws-chat-wrapper {
            padding: 13px;
          }

          .ws-heading h1 {
            font-size: 23px;
          }
        }
      `}</style>

      <div className="ws-header">
        <div className="ws-heading">
          <div className="ws-main-icon">
            <MessagesSquare size={25} />
          </div>

          <div>
            <h1>Team Workspace</h1>
            <p>Connect, communicate and collaborate with your team.</p>
          </div>
        </div>

        <div className="ws-live">
          <span className="ws-live-dot"></span>
          Team Communication
        </div>
      </div>

      <div className="ws-info-grid">
        <div className="ws-info-card">
          <div className="ws-info-icon">
            <MessagesSquare size={20} />
          </div>
          <div>
            <h3>Communication</h3>
            <p>Team Messages</p>
          </div>
        </div>

        <div className="ws-info-card">
          <div className="ws-info-icon">
            <Users size={20} />
          </div>
          <div>
            <h3>Collaboration</h3>
            <p>Work Together</p>
          </div>
        </div>

        <div className="ws-info-card">
          <div className="ws-info-icon">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h3>Workspace</h3>
            <p>Shared Environment</p>
          </div>
        </div>
      </div>

      <div className="ws-chat-wrapper">
        <div className="ws-chat-title">
          <Radio size={20} color="#397653" />
          <div>
            <h2>Team Chat</h2>
            <p>Send messages and stay connected with your team.</p>
          </div>
        </div>

        <WorkspaceChat />
      </div>

    </div>
  )
}

export default Workspace
