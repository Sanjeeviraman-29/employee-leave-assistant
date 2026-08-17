const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/*
=========================================
 GENERIC API REQUEST
=========================================
*/

async function apiRequest(
  endpoint,
  options = {}
) {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,

      headers: {
        "Content-Type": "application/json",

        ...(token && {
          Authorization: `Bearer ${token}`,
        }),

        ...options.headers,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Something went wrong"
    );
  }

  return data;
}


/*
=========================================
 AUTH
=========================================
*/

export async function login(
  email,
  password
) {
  return apiRequest(
    "/auth/login",
    {
      method: "POST",

      body: JSON.stringify({
        email,
        password,
      }),
    }
  );
}


/*
=========================================
 EMPLOYEE
=========================================
*/

export async function getCurrentEmployee() {
  return apiRequest(
    "/employees/me"
  );
}


/*
=========================================
 LEAVE BALANCE
=========================================
*/

export async function getLeaveBalance() {
  return apiRequest(
    "/leave/balance"
  );
}


/*
=========================================
 LEAVE REQUESTS
=========================================
*/

export async function getLeaveRequests() {
  return apiRequest(
    "/leave/requests"
  );
}


/*
=========================================
 SUBMIT LEAVE REQUEST
=========================================
*/

export async function submitLeaveRequest(
  leaveRequest
) {
  return apiRequest(
    "/leave/requests",
    {
      method: "POST",

      body: JSON.stringify(
        leaveRequest
      ),
    }
  );
}