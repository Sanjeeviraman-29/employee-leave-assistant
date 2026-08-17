import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LeaveRequest() {
  const navigate = useNavigate();

  // Temporary employee data.
  // Later this will come from the backend.
  const employee = {
    name: "Diya",
    employeeId: "EMP001",
  };

  // Temporary leave balance.
  // Later this will come from the backend.
  const leaveBalance = {
    Annual: 12,
    Sick: 5,
    Casual: 3,
  };

  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  /*
   * Calculate number of leave days.
   *
   * Example:
   * Aug 20 → Aug 22
   * = 3 days
   */
  const calculateLeaveDays = () => {
    if (!startDate || !endDate) {
      return 0;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    const difference =
      end.getTime() - start.getTime();

    const days =
      difference / (1000 * 60 * 60 * 24);

    return days + 1;
  };

  const leaveDays = calculateLeaveDays();

  /*
   * Get the balance for the currently
   * selected leave type.
   */
  const selectedBalance =
    leaveType
      ? leaveBalance[leaveType]
      : null;

  const handleSubmit = (event) => {
    event.preventDefault();

    setError("");
    setSuccess(false);

    /*
     * Make sure dates are valid.
     */
    if (endDate < startDate) {
      setError(
        "End date cannot be before the start date."
      );

      return;
    }

    /*
     * Make sure a valid number of days exists.
     */
    if (leaveDays <= 0) {
      setError(
        "Please select valid leave dates."
      );

      return;
    }

    /*
     * Check leave balance.
     */
    if (
      selectedBalance !== null &&
      leaveDays > selectedBalance
    ) {
      setError(
        `You only have ${selectedBalance} ${leaveType.toLowerCase()} leave days available.`
      );

      return;
    }

    /*
     * This is the object that we will eventually
     * send to your backend.
     */
    const leaveRequestData = {
      employeeId: employee.employeeId,
      leaveType: leaveType,
      startDate: startDate,
      endDate: endDate,
      days: leaveDays,
      reason: reason,
    };

    /*
     * For now, we are just printing the data.
     *
     * Later this will become:
     *
     * await submitLeaveRequest(leaveRequestData)
     */
    console.log(
      "Leave Request:",
      leaveRequestData
    );

    setSuccess(true);

    /*
     * Clear the form after submission.
     */
    setLeaveType("");
    setStartDate("");
    setEndDate("");
    setReason("");
  };

  const handleCancel = () => {
    navigate("/dashboard");
  };

  return (
    <div className="leave-page">

      {/* =================================
          TOP BAR
      ================================== */}

      <header className="leave-page-header">

        <div className="leave-page-brand">

          <div className="leave-page-brand-icon">
            L
          </div>

          <span>LeaveFlow</span>

        </div>

        <button
          className="back-dashboard-button"
          onClick={handleCancel}
        >
          ← Dashboard
        </button>

      </header>


      {/* =================================
          PAGE CONTENT
      ================================== */}

      <main className="leave-page-content">

        <div className="leave-page-heading">

          <div>

            <p className="leave-page-eyebrow">
              LEAVE MANAGEMENT
            </p>

            <h1>
              Request Leave
            </h1>

            <p>
              Submit a new leave request for approval.
            </p>

          </div>

        </div>


        {/* =================================
            SUCCESS MESSAGE
        ================================== */}

        {success && (

          <div className="leave-success-message">

            <div className="success-icon">
              ✓
            </div>

            <div>

              <strong>
                Leave request submitted
              </strong>

              <p>
                Your request has been submitted and is
                currently pending approval.
              </p>

            </div>

          </div>

        )}


        {/* =================================
            MAIN GRID
        ================================== */}

        <div className="leave-page-grid">


          {/* =================================
              FORM
          ================================== */}

          <section className="leave-form-card">

            <div className="leave-card-heading">

              <h2>
                Leave Details
              </h2>

              <p>
                Enter the details for your leave request.
              </p>

            </div>


            <form onSubmit={handleSubmit}>

              {/* Employee */}

              <div className="employee-fields">

                <div className="leave-form-group">

                  <label>
                    Employee Name
                  </label>

                  <input
                    type="text"
                    value={employee.name}
                    readOnly
                  />

                </div>


                <div className="leave-form-group">

                  <label>
                    Employee ID
                  </label>

                  <input
                    type="text"
                    value={employee.employeeId}
                    readOnly
                  />

                </div>

              </div>


              {/* Leave Type */}

              <div className="leave-form-group">

                <label htmlFor="leaveType">
                  Leave Type
                </label>

                <select
                  id="leaveType"
                  value={leaveType}
                  onChange={(event) => {
                    setLeaveType(
                      event.target.value
                    );

                    setError("");
                    setSuccess(false);
                  }}
                  required
                >

                  <option value="">
                    Select leave type
                  </option>

                  <option value="Annual">
                    Annual Leave
                  </option>

                  <option value="Sick">
                    Sick Leave
                  </option>

                  <option value="Casual">
                    Casual Leave
                  </option>

                </select>

              </div>


              {/* Dates */}

              <div className="employee-fields">

                <div className="leave-form-group">

                  <label htmlFor="startDate">
                    Start Date
                  </label>

                  <input
                    id="startDate"
                    type="date"
                    value={startDate}
                    onChange={(event) => {
                      setStartDate(
                        event.target.value
                      );

                      setError("");
                      setSuccess(false);
                    }}
                    required
                  />

                </div>


                <div className="leave-form-group">

                  <label htmlFor="endDate">
                    End Date
                  </label>

                  <input
                    id="endDate"
                    type="date"
                    value={endDate}
                    min={startDate}
                    onChange={(event) => {
                      setEndDate(
                        event.target.value
                      );

                      setError("");
                      setSuccess(false);
                    }}
                    required
                  />

                </div>

              </div>


              {/* Duration */}

              {leaveDays > 0 && (

                <div className="leave-duration-box">

                  <div className="duration-icon">
                    ⏱
                  </div>

                  <div>

                    <span>
                      Leave Duration
                    </span>

                    <strong>
                      {leaveDays}{" "}
                      {leaveDays === 1
                        ? "day"
                        : "days"}
                    </strong>

                  </div>

                </div>

              )}


              {/* Reason */}

              <div className="leave-form-group">

                <label htmlFor="reason">

                  Reason

                  <span className="optional">
                    Optional
                  </span>

                </label>

                <textarea
                  id="reason"
                  rows="4"
                  placeholder="Briefly describe the reason for your leave..."
                  value={reason}
                  onChange={(event) =>
                    setReason(
                      event.target.value
                    )
                  }
                />

              </div>


              {/* Error */}

              {error && (

                <div className="leave-error-message">

                  <span>
                    !
                  </span>

                  <p>
                    {error}
                  </p>

                </div>

              )}


              {/* Actions */}

              <div className="leave-form-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="submit-leave-button"
                >
                  Submit Request
                </button>

              </div>

            </form>

          </section>


          {/* =================================
              LEAVE BALANCE
          ================================== */}

          <aside className="leave-balance-card">

            <div className="leave-card-heading">

              <h2>
                Your Leave Balance
              </h2>

              <p>
                Available days for 2026
              </p>

            </div>


            {/* Annual */}

            <div className="request-balance-item">

              <div className="request-balance-icon annual-icon">
                A
              </div>

              <div className="request-balance-details">

                <strong>
                  Annual Leave
                </strong>

                <span>
                  {leaveBalance.Annual} days available
                </span>

              </div>

              <strong className="request-balance-number">
                {leaveBalance.Annual}
              </strong>

            </div>


            {/* Sick */}

            <div className="request-balance-item">

              <div className="request-balance-icon sick-icon">
                S
              </div>

              <div className="request-balance-details">

                <strong>
                  Sick Leave
                </strong>

                <span>
                  {leaveBalance.Sick} days available
                </span>

              </div>

              <strong className="request-balance-number">
                {leaveBalance.Sick}
              </strong>

            </div>


            {/* Casual */}

            <div className="request-balance-item">

              <div className="request-balance-icon casual-icon">
                C
              </div>

              <div className="request-balance-details">

                <strong>
                  Casual Leave
                </strong>

                <span>
                  {leaveBalance.Casual} days available
                </span>

              </div>

              <strong className="request-balance-number">
                {leaveBalance.Casual}
              </strong>

            </div>


            {/* Selected balance */}

            {selectedBalance !== null && (

              <div className="selected-balance-box">

                <span>
                  Selected leave balance
                </span>

                <strong>
                  {selectedBalance - leaveDays >= 0
                    ? selectedBalance - leaveDays
                    : 0}
                  {" "}
                  days after this request
                </strong>

              </div>

            )}


            {/* Information */}

            <div className="leave-info-box">

              <div className="info-icon">
                i
              </div>

              <div>

                <strong>
                  Before you submit
                </strong>

                <p>
                  Make sure your selected dates and
                  leave type are correct. Your request
                  will be sent to your manager for approval.
                </p>

              </div>

            </div>

          </aside>

        </div>

      </main>

    </div>
  );
}

export default LeaveRequest;