import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useJobContext } from "../context/JobContext";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, updateJob, deleteJob } = useJobContext();

  const job = jobs.find((j) => j.id === id);
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (job) setForm(job);
  }, [job]);

  if (!form) {
    return (
      <p className="text-center text-[#2f4156] py-10">Job not found.</p>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    updateJob(id, form);
    navigate("/");
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this job?")) {
      deleteJob(id);
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5efeb] py-10 px-4">
      <h2 className="text-3xl font-bold text-center text-[#2f4156] mb-8">
        Edit Job Details
      </h2>

      <form
        onSubmit={handleUpdate}
        className="bg-[#ffffff] p-8 rounded-2xl shadow-lg max-w-2xl mx-auto space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[#2f4156] font-semibold mb-1">
              Job Title
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full border border-[#c8d9e6] rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#c8d9e6] outline-none"
            />
          </div>

          <div>
            <label className="block text-[#2f4156] font-semibold mb-1">
              Company
            </label>
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              required
              className="w-full border border-[#567c8d] rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#567c8d] outline-none"
            />
            {/* Company Logo and Domain Preview */}
            {form.logo && (
              <div className="flex items-center gap-3 mt-2">
                <img
                  src={form.logo}
                  alt={`${form.company} logo`}
                  className="w-10 h-10 object-contain rounded"
                />
                <span className="text-sm text-gray-500 lowercase">{form.domain}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-[#2f4156] font-semibold mb-1">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border border-[#2f4156] rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#2f4156] outline-none"
            >
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="offered">Offered</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div>
            <label className="block text-[#2f4156] font-semibold mb-1">
              Application Date
            </label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full border border-[#567c8d] rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#567c8d] outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-[#2f4156] font-semibold mb-1">Notes</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows="4"
            className="w-full border border-[#c8d9e6] rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#c8d9e6] outline-none"
          />
        </div>

        <div className="flex justify-between gap-4">
          <button
            type="submit"
            className="flex-1 bg-[#567c8d] text-white font-medium py-3 rounded-lg hover:bg-[#2f4156] transition shadow"
          >
            Update
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="flex-1 bg-[#2f4156] text-white font-medium py-3 rounded-lg hover:bg-[#567c8d] transition shadow"
          >
            Delete
          </button>
        </div>
      </form>
    </div>
  );
};

export default JobDetails;
