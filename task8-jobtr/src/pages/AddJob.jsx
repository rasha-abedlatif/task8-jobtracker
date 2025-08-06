import React, { useState, useEffect } from "react";
import { useJobContext } from "../context/JobContext";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";

const AddJob = () => {
  const { addJob } = useJobContext();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    company: "",
    status: "Applied",
    date: "",
    notes: "",
  });

  // === New states for enhanced company insights ===
  const [companyInput, setCompanyInput] = useState("");
  const [companySuggestions, setCompanySuggestions] = useState([]);
  const [selectedCompanyInfo, setSelectedCompanyInfo] = useState(null);

  // Debounced fetch suggestions when companyInput changes
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (companyInput.trim().length < 2) {
        setCompanySuggestions([]);
        return;
      }
      try {
        const res = await axios.get(
          `https://autocomplete.clearbit.com/v1/companies/suggest?query=${companyInput}`
        );
        setCompanySuggestions(res.data);
      } catch (err) {
        console.error("Error fetching company suggestions", err);
      }
    };

    const debounce = setTimeout(fetchSuggestions, 400);
    return () => clearTimeout(debounce);
  }, [companyInput]);

  // === Handlers ===

  // For all other form fields (except company)
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "company") {
      // Update company input and clear selection if user types manually
      setCompanyInput(value);
      setSelectedCompanyInfo(null);
      setForm((prev) => ({ ...prev, company: value }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // When user clicks a company suggestion
  const handleSelectCompany = (suggestion) => {
    setCompanyInput(suggestion.name);
    setSelectedCompanyInfo({
      name: suggestion.name,
      logo: suggestion.logo,
      domain: suggestion.domain,
    });
    setCompanySuggestions([]);
    setForm((prev) => ({ ...prev, company: suggestion.name }));
  };

  // On form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.company || !form.status) {
      // Optional: add toast here if you want
      alert("Please fill in all required fields");
      return;
    }

    const newJob = {
      ...form,
      id: uuidv4(),
      logo: selectedCompanyInfo?.logo || "",
      domain: selectedCompanyInfo?.domain || "",
    };

    addJob(newJob);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ffffff] via-[#f5efeb] to-[#c8d9e6] py-12 px-4">
      <h2 className="text-4xl font-extrabold text-center text-[#2f4156] mb-10 drop-shadow-sm">
        Add New Job Application
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-3xl shadow-xl max-w-3xl mx-auto space-y-8 border border-[#c8d9e6]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Job Title */}
          <div>
            <label className="block text-[#2f4156] font-semibold mb-2">
              Job Title
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full border border-[#c8d9e6] rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#567c8d] outline-none text-[#2f4156]"
            />
          </div>

          {/* Company with autocomplete */}
          <div className="relative">
            <label className="block text-[#2f4156] font-semibold mb-2">
              Company
            </label>
            <input
              type="text"
              name="company"
              value={companyInput}
              onChange={handleChange}
              required
              autoComplete="off"
              className="w-full border border-[#c8d9e6] rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#567c8d] outline-none text-[#2f4156]"
            />

            {/* Suggestions dropdown */}
            {companySuggestions.length > 0 && !selectedCompanyInfo && (
              <ul className="absolute z-10 w-full bg-white border mt-1 rounded shadow max-h-48 overflow-y-auto">
                {companySuggestions.map((suggestion, idx) => (
                  <li
                    key={idx}
                    onClick={() => handleSelectCompany(suggestion)}
                    className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer"
                  >
                    <img
                      src={suggestion.logo}
                      alt=""
                      className="w-5 h-5 rounded"
                      loading="lazy"
                    />
                    <span>{suggestion.name}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Selected company preview */}
            {selectedCompanyInfo && (
              <div className="flex items-center gap-4 mt-2 bg-gray-50 p-3 rounded shadow-inner">
                <img
                  src={selectedCompanyInfo.logo}
                  alt="Company logo"
                  className="w-10 h-10 object-contain rounded"
                  loading="lazy"
                />
                <div>
                  <p className="font-semibold">{selectedCompanyInfo.name}</p>
                  <p className="text-sm text-gray-500">
                    {selectedCompanyInfo.domain}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Application Status */}
          <div>
            <label className="block text-[#2f4156] font-semibold mb-2">
              Application Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border border-[#c8d9e6] rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#567c8d] outline-none text-[#2f4156]"
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Offered</option>
              <option>Rejected</option>
            </select>
          </div>

          {/* Application Date */}
          <div>
            <label className="block text-[#2f4156] font-semibold mb-2">
              Application Date
            </label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              className="w-full border border-[#c8d9e6] rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#567c8d] outline-none text-[#2f4156]"
            />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-[#2f4156] font-semibold mb-2">
            Notes (optional)
          </label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows="4"
            className="w-full border border-[#c8d9e6] rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#567c8d] outline-none text-[#2f4156]"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-[#567c8d] text-white font-bold py-3 rounded-xl shadow-md hover:bg-[#2f4156] transition-all text-lg"
        >
          Add Job
        </button>
      </form>
    </div>
  );
};

export default AddJob;
