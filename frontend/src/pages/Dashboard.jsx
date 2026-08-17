import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  // Temporary mock data.
  // This will later come from the backend API.
  const employee = {
    name: "Diya",
    employeeId: "EMP001",
    department: "Engineering",
  };

  const leaveBalance = {
    annual: 12,
    sick: 5,
    casual: 3,
  };

  const leaveRequests = [
    {
      id: 1,
      type: "Annual Leave",
      startDate: "20 Aug 2026",
      endDate: "22 Aug 2026",
      days: 3,
      status: "Pending",
    },
    {
      id: 2,
      type: "Sick Leave",
      startDate: "10 Aug 2026",
      endDate: "10 Aug 2026",
      days: 1,
      status: "Approved",
    },
    {
      id: 3,
      type: "Casual Leave",
      startDate: "02 Jul 2026",
      endDate: "02 Jul 2026",
      days: 1,
      status: "Rejected",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="app-layout">

      {/* =========================
          SIDEBAR
      ========================== */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">
            L
          </div>

          <span>LeaveFlow</span>
        </div>

        <nav className="sidebar-nav">

          <button className="nav-item active">
            <span className="nav-icon">⌂</span>
            Dashboard
          </button>

          <button
            className="nav-item"
            onClick={() => navigate("/leave-request")}
          >
            <span className="nav-icon">＋</span>
            Request Leave
          </button>

          <button className="nav-item">
            <span className="nav-icon">▣</span>
            My Leaves
          </button>

          <button className="nav-item">
            <span className="nav-icon">□</span>
            Calendar
          </button>

        </nav>

        <div className="sidebar-bottom">

          <button className="nav-item">
            <span className="nav-icon">◎</span>
            Profile
          </button>

          <button
            className="nav-item logout"
            onClick={handleLogout}
          >
            <span className="nav-icon">↪</span>
            Logout
          </button>

        </div>

      </aside>


      {/* =========================
          MAIN CONTENT
      ========================== */}

      <main className="main-content">

        {/* Top bar */}

        <header className="topbar">

          <div className="mobile-brand">
            LeaveFlow
          </div>

          <div className="topbar-right">

            <button className="notification-btn">
              🔔
            </button>

            <div className="user-menu">

              <div className="avatar">
                {employee.name.charAt(0)}
              </div>

              <div className="user-details">
                <strong>{employee.name}</strong>
                <span>{employee.employeeId}</span>
              </div>

            </div>

          </div>

        </header>


        {/* Page content */}

        <div className="page-content">

          {/* Welcome */}

          <section className="welcome-section">

            <div>
              <p className="welcome-label">
                EMPLOYEE DASHBOARD
              </p>

              <h1>
                Good morning, {employee.name} 👋
              </h1>

              <p className="welcome-description">
                Here's an overview of your leave balance
                and recent requests.
              </p>
            </div>

            <button
              className="primary-button"
              onClick={() => navigate("/leave-request")}
            >
              <span>＋</span>
              Request Leave
            </button>

          </section>


          {/* =========================
              LEAVE BALANCE
          ========================== */}

          <section>

            <div className="section-heading">

              <div>
                <h2>Leave Balance</h2>
                <p>Your available leave for this year</p>
              </div>

            </div>


            <div className="balance-grid">

              {/* Annual */}

              <div className="balance-card annual">

                <div className="balance-card-top">

                  <div className="balance-icon">
                    A
                  </div>

                  <span className="balance-status">
                    Available
                  </span>

                </div>

                <div className="balance-number">
                  {leaveBalance.annual}
                </div>

                <div className="balance-title">
                  Annual Leave
                </div>

                <div className="balance-footer">
                  days remaining
                </div>

              </div>


              {/* Sick */}

              <div className="balance-card sick">

                <div className="balance-card-top">

                  <div className="balance-icon">
                    S
                  </div>

                  <span className="balance-status">
                    Available
                  </span>

                </div>

                <div className="balance-number">
                  {leaveBalance.sick}
                </div>

                <div className="balance-title">
                  Sick Leave
                </div>

                <div className="balance-footer">
                  days remaining
                </div>

              </div>


              {/* Casual */}

              <div className="balance-card casual">

                <div className="balance-card-top">

                  <div className="balance-icon">
                    C
                  </div>

                  <span className="balance-status">
                    Available
                  </span>

                </div>

                <div className="balance-number">
                  {leaveBalance.casual}
                </div>

                <div className="balance-title">
                  Casual Leave
                </div>

                <div className="balance-footer">
                  days remaining
                </div>

              </div>

            </div>

          </section>


          {/* =========================
              RECENT REQUESTS
          ========================== */}

          <section className="requests-section">

            <div className="section-heading requests-heading">

              <div>
                <h2>Recent Leave Requests</h2>

                <p>
                  Track the status of your applications
                </p>
              </div>

              <button
                className="view-all-button"
              >
                View all
              </button>

            </div>


            <div className="requests-card">

              {/* Table header */}

              <div className="request-table-header">

                <span>Leave Type</span>
                <span>Start Date</span>
                <span>End Date</span>
                <span>Duration</span>
                <span>Status</span>

              </div>


              {/* Requests */}

              {leaveRequests.map((request) => (

                <div
                  className="request-table-row"
                  key={request.id}
                >

                  <div className="leave-type">

                    <div className="leave-type-icon">
                      {request.type.charAt(0)}
                    </div>

                    <span>
                      {request.type}
                    </span>

                  </div>

                  <span>
                    {request.startDate}
                  </span>

                  <span>
                    {request.endDate}
                  </span>

                  <span>
                    {request.days}{" "}
                    {request.days === 1 ? "day" : "days"}
                  </span>

                  <span
                    className={`status-badge ${request.status.toLowerCase()}`}
                  >
                    <span className="status-dot"></span>
                    {request.status}
                  </span>

                </div>

              ))}

            </div>

          </section>


          {/* Employee information */}

          <section className="employee-info">

            <div className="employee-info-left">

              <div className="large-avatar">
                {employee.name.charAt(0)}
              </div>

              <div>
                <h3>{employee.name}</h3>

                <p>
                  {employee.department} ·{" "}
                  {employee.employeeId}
                </p>
              </div>

            </div>

            <div className="employee-info-right">

              <span>Current Year</span>

              <strong>2026</strong>

            </div>

          </section>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;