import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/employees";

const readStoredEmployees = () => {
  const stored = localStorage.getItem("employees");
  return stored ? JSON.parse(stored) : [];
};

const writeStoredEmployees = (employees) => {
  localStorage.setItem("employees", JSON.stringify(employees));
};

export const getEmployees = async () => {
  try {
    const response = await axios.get(API_URL);
    console.log("[EmployeeService] Fetched employees:", response.data);
    return response;
  } catch (error) {
    console.error("[EmployeeService] Failed to fetch employees:", error);
    return { data: readStoredEmployees() };
  }
};

export const addEmployee = async (employee) => {
  console.log("[EmployeeService] POST:", employee);

  try {
    const response = await axios.post(API_URL, employee);
    console.log("[EmployeeService] Added employee:", response.data);
    return response;
  } catch (error) {
    console.error("[EmployeeService] Add employee failed:", error);

    const newEmployee = {
      id: Date.now(),
      ...employee,
    };

    const currentEmployees = readStoredEmployees();
    const updatedEmployees = [...currentEmployees, newEmployee];
    writeStoredEmployees(updatedEmployees);

    return { data: newEmployee };
  }
};

export const deleteEmployee = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    console.log("[EmployeeService] Deleted employee:", id);
    return response;
  } catch (error) {
    console.error("[EmployeeService] Delete employee failed:", error);

    const currentEmployees = readStoredEmployees();
    const updatedEmployees = currentEmployees.filter((employee) => employee.id !== id);
    writeStoredEmployees(updatedEmployees);

    return { data: updatedEmployees };
  }
};

export const updateEmployee = (id, employee) =>
  axios.put(`${API_URL}/${id}`, employee);