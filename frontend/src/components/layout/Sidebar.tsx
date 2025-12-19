import CreateTaskForm from "../../pages/dashboard/CreateTaskForm";
import "./Sidebar.css";

interface SidebarProps {
  onTaskCreated: () => void;
  filterStatus: string;
  filterPriority: string;
  setFilterStatus: (value: string) => void;
  setFilterPriority: (value: string) => void;
  sortByDueDate: "asc" | "desc";
  setSortByDueDate: (value: "asc" | "desc") => void;
}

const Sidebar = ({
  onTaskCreated,
  filterStatus,
  filterPriority,
  setFilterStatus,
  setFilterPriority,
  sortByDueDate,
  setSortByDueDate,
}: SidebarProps) => {
  return (
    <aside className="sidebar">
      {/* CREATE TASK */}
      <CreateTaskForm onTaskCreated={onTaskCreated} />

      {/* FILTERS */}
      <div className="filters">
        <h3>Filters</h3>

        {/* STATUS FILTER */}
        <label>
          Status:
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">All</option>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="REVIEW">Review</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </label>

        {/* PRIORITY FILTER */}
        <label>
          Priority:
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
          >
            <option value="">All</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
          </select>
        </label>

        {/* SORTING */}
        <label>
          Sort by Due Date:
          <select
            value={sortByDueDate}
            onChange={(e) =>
              setSortByDueDate(e.target.value as "asc" | "desc")
            }
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </label>
      </div>
    </aside>
  );
};

export default Sidebar;
