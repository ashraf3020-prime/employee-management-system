import { useEffect, useState } from "react";
import "./App.css";
import {
  getEmployees,
  addEmployee,
  deleteEmployee,
} from "./services/EmployeeService";

function App() {
  const [employees, setEmployees] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = () => {
    getEmployees()
      .then((response) => {
        const list = Array.isArray(response.data) ? response.data : [];
        console.log("[App] Loaded employees:", list);
        setEmployees(list);
      })
      .catch((error) => {
        console.error("[App] Failed to load employees:", error);
      });
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveEmployee = () => {
    console.log("[App] Add button clicked");
    console.log("[App] Form data:", form);

    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    addEmployee(form)
      .then((response) => {
        console.log("[App] Server response:", response.data);
        loadEmployees();

        setForm({
          name: "",
          email: "",
          password: "",
        });
      })
      .catch((error) => {
        console.error("[App] Add employee failed:", error);
      });
  };

  const removeEmployee = (id) => {
    deleteEmployee(id)
      .then(() => {
        loadEmployees();
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Enter Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          placeholder="Enter Email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="password"
          placeholder="Enter Password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
<button type="button" onClick={saveEmployee}>
  Add Employee
</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.password}</td>
              <td>
                <button
                  className="delete"
                  onClick={() => removeEmployee(employee.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;