import React, { useState, useMemo } from "react";
import { useJobContext } from "../context/JobContext";
import { format } from "date-fns";
import toast from "react-hot-toast";
import ExportImport from "../components/ExportImport";
import Select from "react-select";
import {
  FaCheckCircle,
  FaCalendarAlt,
  FaGift,
  FaTimesCircle,
} from "react-icons/fa";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const statusIcons = {
  applied: <FaCheckCircle className="text-[#567c8d] text-xl" />,
  interview: <FaCalendarAlt className="text-[#2f4156] text-xl" />,
  offered: <FaGift className="text-[#2f4156] text-xl" />,
  rejected: <FaTimesCircle className="text-red-500 text-xl" />,
};

const statusColors = {
  applied: "border-[#567c8d]",
  interview: "border-[#2f4156]",
  offered: "border-[#c8d9e6]",
  rejected: "border-red-400",
};

const badgeStyles = {
  applied: "bg-[#c8d9e6] text-[#2f4156]",
  interview: "bg-[#f5efeb] text-[#2f4156]",
  offered: "bg-[#567c8d] text-white",
  rejected: "bg-red-100 text-red-600",
};

const chartColors = {
  applied: "#567c8d",
  interview: "#2f4156",
  offered: "#c8d9e6",
  rejected: "#f87171",
};

const statusOptions = [
  { value: "all", label: "All Statuses" },
  { value: "applied", label: "Applied" },
  { value: "interview", label: "Interview" },
  { value: "offered", label: "Offered" },
  { value: "rejected", label: "Rejected" },
];

const sortOptions = [
  { value: "mostRecent", label: "Most Recent" },
  { value: "alphabetical", label: "Alphabetical (Title)" },
  { value: "status", label: "Status" },
];

const Dashboard = () => {
  const { jobs, deleteJob } = useJobContext();

  const [statusFilter, setStatusFilter] = useState(statusOptions[0]);
  const [companyFilter, setCompanyFilter] = useState(null);
  const [sortOption, setSortOption] = useState(sortOptions[0]);

  const companyOptions = useMemo(() => {
    const uniqueCompanies = Array.from(
      new Set(jobs.map((job) => job.company).filter(Boolean))
    );
    return [{ value: "all", label: "All Companies" }].concat(
      uniqueCompanies.map((company) => ({ value: company, label: company }))
    );
  }, [jobs]);

  const handleDelete = (id) => {
    deleteJob(id);
    toast.success("Job deleted");
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const jobStatus = job.status.toLowerCase();
      if (statusFilter.value !== "all" && jobStatus !== statusFilter.value) {
        return false;
      }
      if (
        companyFilter &&
        companyFilter.value !== "all" &&
        job.company !== companyFilter.value
      ) {
        return false;
      }
      return true;
    });
  }, [jobs, statusFilter, companyFilter]);

  const sortedJobs = useMemo(() => {
    const sorted = [...filteredJobs];
    switch (sortOption.value) {
      case "mostRecent":
        sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case "alphabetical":
        sorted.sort((a, b) =>
          a.title.localeCompare(b.title, undefined, { sensitivity: "base" })
        );
        break;
      case "status":
        const order = ["applied", "interview", "offered", "rejected"];
        sorted.sort(
          (a, b) =>
            order.indexOf(a.status.toLowerCase()) -
            order.indexOf(b.status.toLowerCase())
        );
        break;
      default:
        break;
    }
    return sorted;
  }, [filteredJobs, sortOption]);

  const countByStatus = (status) =>
    jobs.filter((job) => job.status.toLowerCase() === status).length;

  const chartData = ["applied", "interview", "offered", "rejected"]
    .map((status) => ({
      name: status.charAt(0).toUpperCase() + status.slice(1),
      value: countByStatus(status),
      fill: chartColors[status],
    }))
    .filter((entry) => entry.value > 0);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 bg-[#f5efeb] min-h-screen">
      <h2 className="text-3xl font-bold mb-8 text-[#2f4156] tracking-tight">
        Track Your Job Application Process
      </h2>

      {/* Filter & Sort Controls */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        <div>
          <label className="block mb-1 font-semibold text-[#2f4156]">
            Filter by Status
          </label>
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={setStatusFilter}
            isSearchable={false}
            className="text-[#2f4156]"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold text-[#2f4156]">
            Filter by Company
          </label>
          <Select
            options={companyOptions}
            value={companyFilter || companyOptions[0]}
            onChange={setCompanyFilter}
            isSearchable={true}
            className="text-[#2f4156]"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold text-[#2f4156]">
            Sort By
          </label>
          <Select
            options={sortOptions}
            value={sortOption}
            onChange={setSortOption}
            isSearchable={false}
            className="text-[#2f4156]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pie Chart */}
<div className="bg-white rounded-xl p-4 shadow-sm border border-[#c8d9e6] w-full h-[400px] flex flex-col justify-between">
  <h3 className="text-lg font-semibold text-[#2f4156] mb-2">
    Status Overview
  </h3>

  <div className="h-[250px]">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          outerRadius="70%"
          dataKey="value"
          labelLine={false}
          label={false}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  </div>

  {/* Custom Legend with % */}
  <div className="mt-4 flex justify-center">
    <ul className="flex flex-wrap gap-4 text-sm font-medium text-[#2f4156]">
      {chartData.map((entry, index) => {
        const total = chartData.reduce((sum, item) => sum + item.value, 0);
        const percent = ((entry.value / total) * 100).toFixed(0);
        return (
          <li key={index} className="flex items-center gap-2">
            <span
              className="inline-block w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.fill }}
            />
            {entry.name} ({percent}%)
          </li>
        );
      })}
    </ul>
  </div>
</div>


        {/* Job List */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {sortedJobs.length === 0 ? (
            <div className="text-center text-[#567c8d] text-lg py-20">
              No job applications found.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {sortedJobs.map((job) => {
                const status = job.status.toLowerCase();
                return (
                  <div
                    key={job.id}
                    className={`flex items-stretch border-l-4 ${
                      statusColors[status]
                    } bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden`}
                  >
                    <div className="flex-1 p-5">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="text-lg font-semibold text-[#2f4156]">
                          {job.title}
                        </h3>
                        <span className="text-xs text-[#567c8d]">
                          {format(new Date(job.date), "PPP")}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        {job.logo && (
                          <img
                            src={job.logo}
                            alt={`${job.company} logo`}
                            className="w-12 h-7 object-contain rounded-full border"
                          />
                        )}
                        <p className="text-[#567c8d] font-medium">{job.company}</p>
                      </div>
                      {job.domain && (
                        <p className="text-xs text-gray-400 lowercase">{job.domain}</p>
                      )}
                      <p className="text-sm text-[#2f4156]">{job.location}</p>
                    </div>
                    <div className="border-l border-[#c8d9e6] px-5 py-4 flex flex-col justify-between items-end w-40">
                      <span
                        className={`text-xs px-3 py-1 rounded-full capitalize font-medium inline-flex items-center gap-1 ${
                          badgeStyles[status]
                        }`}
                      >
                        {statusIcons[status]} {job.status}
                      </span>
                      <div className="flex flex-col gap-2 mt-4">
                        <button
                          onClick={() => handleDelete(job.id)}
                          className="bg-red-100 hover:bg-red-200 text-red-600 font-medium py-1 px-4 rounded-full text-sm transition"
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => (window.location.href = `/job/${job.id}`)}
                          className="bg-[#c8d9e6] hover:bg-[#567c8d] hover:text-white text-[#2f4156] font-medium py-1 px-4 rounded-full text-sm transition"
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <div className="flex justify-end mt-6">
            <ExportImport />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
