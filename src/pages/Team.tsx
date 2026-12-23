
import { useMemo, useState } from "react";
import {
  Search,
  Users,
  UserCheck,
  Building2,
  Mail,
  BriefcaseBusiness,
} from "lucide-react";
import "./Team.css";

type EmployeeStatus = "Active" | "On Leave";

interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  status: EmployeeStatus;
  initials: string;
}

const employees: Employee[] = [
  {
    id: "EMP-001",
    name: "Aisyah Rahman",
    role: "Project Manager",
    department: "Project Management",
    email: "aisyah.rahman@nexora.com",
    status: "Active",
    initials: "AR",
  },
  {
    id: "EMP-002",
    name: "Daniel Tan",
    role: "Senior Software Engineer",
    department: "Software Engineering",
    email: "daniel.tan@nexora.com",
    status: "Active",
    initials: "DT",
  },
  {
    id: "EMP-003",
    name: "Nur Iman Syafiqah",
    role: "Frontend Developer",
    department: "Software Engineering",
    email: "nuriman.syafiqah@nexora.com",
    status: "Active",
    initials: "NI",
  },
  {
    id: "EMP-004",
    name: "Arjun Kumar",
    role: "Infrastructure Engineer",
    department: "IT Infrastructure",
    email: "arjun.kumar@nexora.com",
    status: "Active",
    initials: "AK",
  },
  {
    id: "EMP-005",
    name: "Vinod Kumar",
    role: "Business Analyst",
    department: "Business Intelligence",
    email: "vinod.kumar@nexora.com",
    status: "On Leave",
    initials: "VK",
  },
  {
    id: "EMP-006",
    name: "Sarah Lim",
    role: "UI/UX Designer",
    department: "Product Design",
    email: "sarah.lim@nexora.com",
    status: "Active",
    initials: "SL",
  },
  {
    id: "EMP-007",
    name: "Muhammad Faris",
    role: "Backend Developer",
    department: "Software Engineering",
    email: "muhammad.faris@nexora.com",
    status: "Active",
    initials: "MF",
  },
  {
    id: "EMP-008",
    name: "Emily Wong",
    role: "HR Executive",
    department: "Human Resources",
    email: "emily.wong@nexora.com",
    status: "Active",
    initials: "EW",
  },
];

export function Team() {
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  const departments = [
    "All",
    ...Array.from(new Set(employees.map((employee) => employee.department))),
  ];

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        employee.name.toLowerCase().includes(searchValue) ||
        employee.role.toLowerCase().includes(searchValue) ||
        employee.email.toLowerCase().includes(searchValue) ||
        employee.id.toLowerCase().includes(searchValue);

      const matchesDepartment =
        departmentFilter === "All" ||
        employee.department === departmentFilter;

      return matchesSearch && matchesDepartment;
    });
  }, [search, departmentFilter]);

  const activeMembers = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const onLeaveMembers = employees.filter(
    (employee) => employee.status === "On Leave"
  ).length;

  const totalDepartments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  return (
    <div className="team-page">
      <div className="team-page-header">
        <div>
          <p className="page-eyebrow">ORGANIZATION</p>
          <h2>Team</h2>
          <p>Manage your organization's people and departments.</p>
        </div>
      </div>

      <div className="team-stat-grid">
        <div className="team-stat-card">
          <div className="team-stat-icon total">
            <Users size={20} />
          </div>
          <span>Total Members</span>
          <strong>{employees.length}</strong>
        </div>

        <div className="team-stat-card">
          <div className="team-stat-icon active">
            <UserCheck size={20} />
          </div>
          <span>Active Members</span>
          <strong>{activeMembers}</strong>
        </div>

        <div className="team-stat-card">
          <div className="team-stat-icon departments">
            <Building2 size={20} />
          </div>
          <span>Departments</span>
          <strong>{totalDepartments}</strong>
        </div>

        <div className="team-stat-card">
          <div className="team-stat-icon leave">
            <BriefcaseBusiness size={20} />
          </div>
          <span>On Leave</span>
          <strong>{onLeaveMembers}</strong>
        </div>
      </div>

      <section className="team-directory-section">
        <div className="team-directory-heading">
          <div>
            <h3>Employee Directory</h3>
            <p>View employees and their organizational information.</p>
          </div>
          <span className="team-member-count">
            {filteredEmployees.length} members
          </span>
        </div>

        <div className="team-toolbar">
          <div className="team-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search by name, role, email or ID..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(event) => setDepartmentFilter(event.target.value)}
            aria-label="Filter by department"
          >
            {departments.map((department) => (
              <option key={department} value={department}>
                {department === "All" ? "All Departments" : department}
              </option>
            ))}
          </select>
        </div>

        <div className="team-table-wrapper">
          <table className="team-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Role</th>
                <th>Department</th>
                <th>Email</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <div className="team-employee-cell">
                      <div className="team-avatar">
                        {employee.initials}
                      </div>
                      <strong>{employee.name}</strong>
                    </div>
                  </td>

                  <td className="team-employee-id">{employee.id}</td>

                  <td>{employee.role}</td>

                  <td>{employee.department}</td>

                  <td>
                    <div className="team-email">
                      <Mail size={14} />
                      <span>{employee.email}</span>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`team-status ${employee.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      <span className="team-status-dot" />
                      {employee.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={6} className="team-empty-state">
                    No employees found. Try changing your search or department filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
