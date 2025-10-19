import React, { useState } from 'react';
import { IoIosNotificationsOutline } from "react-icons/io";
import { IoPersonAdd } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";

const tabs = ["All", "Board", "Graph", "Recent"];

export default function Header({
  view = 'tree',
  setView = () => {},
  onHamburger = () => {},
  onInvite = () => {},
  toggleTheme = () => {}
}) {
  const [openUser, setOpenUser] = useState(false);
  const [isOn, setIsOn] = useState(false);
  const [activeTab, setActiveTab] = useState("All");

  return (
    <header>
      <div className="app-header">
        <div className="left">
          <button className="hamburger" onClick={onHamburger}>☰</button>
        </div>

        <div className="right">
          <div
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <IoPersonAdd size={20} onClick={onInvite} />
            <button className="invite" onClick={onInvite}>
              INVITE TEAM MEMBER
            </button>
          </div>

          <div
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '20px'
            }}
          >
            <IoIosNotificationsOutline
              size={24}
              style={{ cursor: 'pointer' }}
              onClick={() => alert('No new notifications (placeholder)')}
            />

            <button className="avatar" onClick={() => setOpenUser(x => !x)}>
              RM
            </button>

            {openUser && (
              <div
                className="user-dropdown"
                onMouseLeave={() => setOpenUser(false)}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 10px"
                  }}
                >
                  <div style={{ paddingLeft: "2px", fontSize: 14 }}>
                    Dark Mode
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={isOn}
                      onChange={() => {
                        setIsOn(!isOn);
                        toggleTheme();
                      }}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div
                  className="user-item"
                  onClick={() => alert('Open profile (placeholder)')}
                >
                  Profile
                </div>
                <div
                  className="user-item"
                  onClick={() => alert("What's New (placeholder)")}
                >
                  What's New
                </div>
                <div
                  className="user-item"
                  onClick={() => alert('Help (placeholder)')}
                >
                  Help
                </div>
                <div
                  className="user-item"
                  onClick={() => alert('Send Feedback (placeholder)')}
                >
                  Send Feedback
                </div>
                <div
                  className="user-item"
                  onClick={() => alert('Hints and shortcuts (placeholder)')}
                >
                  Hints and shortcuts
                </div>
                <div
                  className="user-item"
                  onClick={() => alert('Logout (placeholder)')}
                >
                  Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="nav-container">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`nav-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}

        <div className="more-icon">
          <BsThreeDotsVertical size={18} />
        </div>
      </div>
    </header>
  );
}
