
import { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  BriefcaseBusiness,
  CalendarDays,
  Search,
  ChevronDown,
} from "lucide-react";
import "./Resources.css";

type ResourceStatus = "Available" | "Allocated" | "On Leave";

interface Resource {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  project: string;
  allocation: number;
  status: ResourceStatus;
}

const initialResources: Resource[] = [
  {
    id: "RES-001",
    name: "Daniel Tan",
    role: "Senior Software Engineer",
    department: "Software Engineering",
    email: "daniel.tan@nexora.com",
    project: "CRM Platform",
    allocation: 100,
    status: "Allocated",
  },
  {
    id: "RES-002",
    name: "Nur Iman Syafiqah",
    role: "Frontend Developer",
    department: "Software Engineering",
    email: "nuriman.syafiqah@nexora.com",
    project: "Enterprise Mobile Application",
    allocation: 80,
    status: "Allocated",
  },
  {
    id: "RES-003",
    name: "Arjun Kumar",
    role: "Infrastructure Engineer",
    department: "IT Infrastructure",
    email: "arjun.kumar@nexora.com",
    project: "Cloud Infrastructure Migration",
    allocation: 100,
    status: "Allocated",
  },
  {
    id: "RES-004",
    name: "Sarah Lim",
    role: "UI/UX Designer",
    department: "Product Design",
    email: "sarah.lim@nexora.com",
    project: "Unassigned",
    allocation: 0,
    status: "Available",
  },
  {
    id: "RES-005",
    name: "Muhammad Faris",
    role: "Backend Developer",
    department: "Software Engineering",
    email: "muhammad.faris@nexora.com",
    project: "ERP Implementation",
    allocation: 60,
    status: "Allocated",
  },
  {
    id: "RES-006",
    name: "Vinod Kumar",
    role: "Business Analyst",
    department: "Business Intelligence",
    email: "vinod.kumar@nexora.com",
    project: "Unassigned",
    allocation: 0,
    status: "On Leave",
  },
  {
    id: "RES-007",
    name: "Emily Wong",
    role: "HR Executive",
    department: "Human Resources",
    email: "emily.wong@nexora.com",
    project: "Unassigned",
    allocation: 0,
    status: "Available",
  },
  {
    id: "RES-008",
    name: "Aisyah Rahman",
    role: "Project Manager",
    department: "Project Management",
    email: "aisyah.rahman@nexora.com",
    project: "ERP Implementation",
    allocation: 50,
    status: "Allocated",
  },
];

export function Resources() {
  const [resources, setResources] = useState(initialResources);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [selectedResource, setSelectedResource] =
    useState<Resource | null>(null);

  const totalResources = resources.length;
  const availableResources = resources.filter(
    (resource) => resource.status === "Available"
  ).length;
  const allocatedResources = resources.filter(
    (resource) => resource.status === "Allocated"
  ).length;
  const onLeaveResources = resources.filter(
    (resource) => resource.status === "On Leave"
  ).length;

  const departments = [
    "All Departments",
    ...new Set(resources.map((resource) => resource.department)),
  ];

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const searchMatch = [
        resource.id,
        resource.name,
        resource.role,
        resource.email,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const departmentMatch =
        departmentFilter === "All Departments" ||
        resource.department === departmentFilter;

      const statusMatch =
        statusFilter === "All Statuses" ||
        resource.status === statusFilter;

      return searchMatch && departmentMatch && statusMatch;
    });
  }, [resources, searchTerm, departmentFilter, statusFilter]);

  const updateResourceStatus = (
    resourceId: string,
    newStatus: ResourceStatus
  ) => {
    setResources((currentResources) =>
      currentResources.map((resource) => {
        if (resource.id !== resourceId) return resource;

        return {
          ...resource,
          status: newStatus,
          allocation:
            newStatus === "Available" || newStatus === "On Leave"
              ? 0
              : resource.allocation === 0
                ? 100
                : resource.allocation,
          project:
            newStatus === "Available" || newStatus === "On Leave"
              ? "Unassigned"
              : resource.project,
        };
      })
    );

    setSelectedResource((current) =>
      current?.id === resourceId
        ? {
            ...current,
            status: newStatus,
            allocation:
              newStatus === "Available" || newStatus === "On Leave"
                ? 0
                : current.allocation === 0
                  ? 100
                  : current.allocation,
            project:
              newStatus === "Available" || newStatus === "On Leave"
                ? "Unassigned"
                : current.project,
          }
        : current
    );
  };

  if (selectedResource) {
    const currentResource = resources.find(
      (resource) => resource.id === selectedResource.id
    )!;

    return (
      <div className="resource-details-page">
        <button
          className="resource-back-button"
          onClick={() => setSelectedResource(null)}
        >
          ← Back to Resources
        </button>

        <div className="resource-details-heading">
          <div>
            <p className="resource-eyebrow">RESOURCE MANAGEMENT</p>
            <h2>{currentResource.name}</h2>
            <p>{currentResource.role}</p>
          </div>

          <span
            className={`resource-status status-${currentResource.status
              .toLowerCase()
              .replace(" ", "-")}`}
          >
            {currentResource.status}
          </span>
        </div>

        <section className="resource-details-card">
          <h3>Resource Information</h3>

          <div className="resource-details-grid">
            <div>
              <span>Resource ID</span>
              <strong>{currentResource.id}</strong>
            </div>
            <div>
              <span>Email Address</span>
              <strong>{currentResource.email}</strong>
            </div>
            <div>
              <span>Department</span>
              <strong>{currentResource.department}</strong>
            </div>
            <div>
              <span>Current Project</span>
              <strong>{currentResource.project}</strong>
            </div>
            <div>
              <span>Allocation</span>
              <strong>{currentResource.allocation}%</strong>
            </div>
            <div>
              <span>Availability Status</span>
              <select
                value={currentResource.status}
                onChange={(event) =>
                  updateResourceStatus(
                    currentResource.id,
                    event.target.value as ResourceStatus
                  )
                }
              >
                <option value="Available">Available</option>
                <option value="Allocated">Allocated</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="resources-page">
      <div className="resources-heading">
        <div>
          <p className="resource-eyebrow">RESOURCE MANAGEMENT</p>
          <h2>Resources</h2>
          <p>Manage team capacity, availability and project allocation.</p>
        </div>
      </div>

      <div className="resource-stat-grid">
        <div className="resource-stat-card">
          <div className="resource-stat-icon purple">
            <Users size={20} />
          </div>
          <span>Total Resources</span>
          <strong>{totalResources}</strong>
          <p>Registered team members</p>
        </div>

        <div className="resource-stat-card">
          <div className="resource-stat-icon green">
            <UserCheck size={20} />
          </div>
          <span>Available</span>
          <strong>{availableResources}</strong>
          <p>Ready for allocation</p>
        </div>

        <div className="resource-stat-card">
          <div className="resource-stat-icon blue">
            <BriefcaseBusiness size={20} />
          </div>
          <span>Allocated</span>
          <strong>{allocatedResources}</strong>
          <p>Currently assigned</p>
        </div>

        <div className="resource-stat-card">
          <div className="resource-stat-icon orange">
            <CalendarDays size={20} />
          </div>
          <span>On Leave</span>
          <strong>{onLeaveResources}</strong>
          <p>Currently unavailable</p>
        </div>
      </div>

      <section className="resources-table-section">
        <div className="resources-table-heading">
          <div>
            <h3>Resource Directory</h3>
            <p>View and manage your organization's resources.</p>
          </div>

          <span className="resource-total-count">
            {filteredResources.length} resources
          </span>
        </div>

        <div className="resource-toolbar">
          <div className="resource-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search by name, role or resource ID..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="resource-filter">
            <select
              value={departmentFilter}
              onChange={(event) => setDepartmentFilter(event.target.value)}
            >
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
            <ChevronDown size={15} />
          </div>

          <div className="resource-filter">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All Statuses">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Allocated">Allocated</option>
              <option value="On Leave">On Leave</option>
            </select>
            <ChevronDown size={15} />
          </div>
        </div>

        <div className="resources-table-wrapper">
          <table className="resources-table">
            <thead>
              <tr>
                <th>RESOURCE</th>
                <th>DEPARTMENT</th>
                <th>PROJECT ASSIGNMENT</th>
                <th>ALLOCATION</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {filteredResources.map((resource) => (
                <tr
                  key={resource.id}
                  onClick={() => setSelectedResource(resource)}
                >
                  <td>
                    <div className="resource-person">
                      <div className="resource-avatar">
                        {resource.name
                          .split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <div>
                        <strong>{resource.name}</strong>
                        <span>{resource.role}</span>
                        <small>{resource.id}</small>
                      </div>
                    </div>
                  </td>

                  <td>{resource.department}</td>
                  <td>{resource.project}</td>

                  <td>
                    <div className="resource-allocation">
                      <strong>{resource.allocation}%</strong>
                      <div className="resource-allocation-track">
                        <div
                          style={{ width: `${resource.allocation}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`resource-status status-${resource.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {resource.status}
                    </span>
                  </td>

                  <td>
                    <span className="resource-view-link">View →</span>
                  </td>
                </tr>
              ))}

              {filteredResources.length === 0 && (
                <tr>
                  <td colSpan={6} className="resource-empty">
                    No resources found. Try changing your search or filters.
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
