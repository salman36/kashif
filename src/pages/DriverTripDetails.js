import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import driverService from "../services/driverService";
import companyService from "../services/companyService";

import { Button } from "../components/Button";
import { SearchBar } from "../components/SearchBar";
import "bootstrap/dist/css/bootstrap.min.css";
import { FiEye, FiEdit2, FiTrash2, FiX } from "react-icons/fi"; // Make sure this import is at the top

import {
  createMultiple,
  getCities,
  getDrivers,
} from "../services/adminService";
// Passenger Edit Modal
const Modal = ({ isOpen, onClose, passengers, theme, onSave }) => {
  const [editablePassengers, setEditablePassengers] = useState([]);
  const [isSaving, setIsSaving] = useState(false); // ✅ Loading state

  useEffect(() => {
    const passengersWithFiles = passengers.map((p) => ({
      ...p,
      visaFile: null,
      visa_form_path: p.visa_form_path || null,
    }));
    setEditablePassengers(passengersWithFiles);
  }, [passengers]);

  const handleChange = (index, field, value) => {
    const updated = [...editablePassengers];
    updated[index][field] = value;
    setEditablePassengers(updated);
  };

  const handleVisaUpload = (e, index) => {
    const file = e.target.files[0];
    const updated = [...editablePassengers];
    updated[index].visaFile = file;
    setEditablePassengers(updated);
  };

  const handleSave = async () => {
    setIsSaving(true); // ✅ Show loading
    try {
      await Promise.all(
        editablePassengers.map(async (p) => {
          const formData = new FormData();
          formData.append("id", p.id);
          formData.append("full_name", p.full_name);
          formData.append("id_number", p.id_number);
          formData.append("nationality", p.nationality);
          formData.append("remarks", p.remarks);

          if (p.visaFile) {
            formData.append("visa_form", p.visaFile);
          } else if (p.visa_form_path) {
            formData.append("visa_form_path", p.visa_form_path);
          }

          await driverService.update_passenger_info_with_visa(formData);
        })
      );

      toast.success("Passenger information updated successfully");
      onSave();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update passenger information");
    } finally {
      setIsSaving(false); // ✅ Hide loading
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: theme.backgroundColor }}>
      <div className="modal-dialog modal-lg modal-dialog-centered modal-scrollable">
        <div className="modal-content" style={{ backgroundColor: theme.background, color: theme.textColor }}>
          <div className="modal-header">
            <h5 className="modal-title">Passenger Details</h5>
            <button
              type="button"
              onClick={onClose}
              className="btn border-0 p-0 bg-transparent"
              style={{ color: theme.textColor, fontSize: "1.25rem", marginLeft: "auto" }}
              disabled={isSaving} // ✅ Disable close while saving
            >
              <FiX />
            </button>
          </div>
          <div className="modal-body">
            <table className="table table-striped table-bordered">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>ID Number</th>
                  <th>Nationality</th>
                  <th>Remarks</th>
                  <th>Visa</th>
                </tr>
              </thead>
              <tbody>
                {editablePassengers.map((p, index) => (
                  <tr key={p.id}>
                    <td>
                      <input
                        className="form-control"
                        value={p.full_name}
                        onChange={(e) => handleChange(index, "full_name", e.target.value)}
                        disabled={isSaving}
                      />
                    </td>
                    <td>
                      <input
                        className="form-control"
                        value={p.id_number}
                        onChange={(e) => handleChange(index, "id_number", e.target.value)}
                        disabled={isSaving}
                      />
                    </td>
                    <td>
                      <input
                        className="form-control"
                        value={p.nationality}
                        onChange={(e) => handleChange(index, "nationality", e.target.value)}
                        disabled={isSaving}
                      />
                    </td>
                    <td>
                      <input
                        className="form-control"
                        value={p.remarks}
                        onChange={(e) => handleChange(index, "remarks", e.target.value)}
                        disabled={isSaving}
                      />
                    </td>
                    <td>
                      <div className="d-flex flex-column gap-1">
                        {p.visa_form_path && !p.visaFile && (
                          <a
                            href={p.visa_form_path}
                            target="_blank"
                            rel="noreferrer"
                            style={{ color: theme.primary }}
                          >
                            View
                          </a>
                        )}
                        <input
                          type="file"
                          className="form-control"
                          accept="application/pdf,image/*"
                          onChange={(e) => handleVisaUpload(e, index)}
                          disabled={isSaving}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="modal-footer">
            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving ? "Saving..." : "Save"}
            </Button>
            <Button onClick={onClose} disabled={isSaving}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};


// Trip Edit Modal with city dropdowns
const TripEditModal = ({ isOpen, onClose, letter, theme, onSave }) => {
  const [form, setForm] = useState({
    driver_id: "",
    from: "",
    to: "",
    date: "",
  });
  const [cities, setCities] = useState([]);
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    if (letter) {
      setForm({
        from: letter.from,
        to: letter.to,
        date: letter.date,
        driver_id: letter.driver_id,
      });
    }
  }, [letter]);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await getCities();
        if (res.success) setCities(res.data);
      } catch (error) {
        toast.error("Failed to fetch cities");
      }
    };
    fetchCities();
  }, []);

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const response = await getDrivers();
        if (response.success) {
          setDrivers(response.data);
        } else {
          toast.error("Failed to load drivers");
        }
      } catch (error) {
        console.error("Error fetching drivers:", error);
        toast.error("Failed to fetch drivers");
      }
    };

    fetchDrivers();
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      await driverService.update_trip(letter.id, form);
      toast.success("Trip updated successfully");
      onSave();
      onClose();
    } catch (error) {
      toast.error("Failed to update trip");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-md modal-dialog-centered">
        <div
          className="modal-content"
          style={{ backgroundColor: theme.background, color: theme.textColor }}
        >
          <div className="modal-header">
            <h5 className="modal-title">Edit Trip</h5>
            <button
              type="button"
              onClick={onClose}
              className="btn border-0 p-0 bg-transparent"
              style={{
                color: theme.textColor,
                fontSize: "1.25rem",
                marginLeft: "auto",
              }}
            >
              <FiX />
            </button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Driver</label>
              <select
                className="form-control"
                value={form.driver_id}
                onChange={(e) => handleChange("driver_id", e.target.value)}
              >
                <option value="">Select Driver</option>
                {drivers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">From City</label>
              <select
                className="form-control"
                value={form.from}
                onChange={(e) => handleChange("from", e.target.value)}
              >
                <option value="">Select From</option>
                {cities.map((c) => (
                  <option key={c.id} value={c.city_name}>
                    {c.city_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">To City</label>
              <select
                className="form-control"
                value={form.to}
                onChange={(e) => handleChange("to", e.target.value)}
              >
                <option value="">Select To</option>
                {cities.map((c) => (
                  <option key={c.id} value={c.city_name}>
                    {c.city_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Date</label>
              <input
                className="form-control"
                type="date"
                value={form.date}
                onChange={(e) => handleChange("date", e.target.value)}
              />
            </div>
          </div>
          <div className="modal-footer">
            <Button onClick={handleSave}>Save</Button>
            <Button onClick={onClose}>Cancel</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Component
const DriverTripDetails = () => {
  const { id } = useParams();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [letters, setLetters] = useState([]);
  const [filteredLetters, setFilteredLetters] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedPassengers, setSelectedPassengers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [editingLetter, setEditingLetter] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalItems = filteredLetters.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const currentItems = filteredLetters.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openPassengerModal = (passengers) => {
    setSelectedPassengers(passengers);
    setIsModalOpen(true);
  };

  const fetchAllLetters = async () => {
    setLoading(true);
    try {
      const res = await companyService.getAllDriverLetters(id);
      if (res.success && Array.isArray(res.data)) {
        setLetters(res.data);
        setFilteredLetters(res.data);
      } else {
        toast.error("Failed to fetch data.");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    fetchAllLetters();
  }, [id]);

  useEffect(() => {
    const filtered = letters.filter((letter) =>
      [letter.from, letter.to, letter.date].some((val) =>
        val?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
    setFilteredLetters(filtered);
    setCurrentPage(1);
  }, [searchTerm, letters]);

  const handleDeleteTrip = async (id) => {
    if (!window.confirm("Are you sure you want to delete this trip?")) return;

    try {
      const response = await companyService.deleteDriverLetter(id);
      if (response.success) {
        toast.success("Trip deleted successfully");
        fetchAllLetters(); // Refresh list
      } else {
        toast.error("Failed to delete trip");
      }
    } catch (error) {
      toast.error("Error deleting trip");
      console.error(error);
    }
  };

  return (
    <div className="container mt-4" style={{ color: theme.textColor }}>
      <ToastContainer />
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Trip Letters</h4>
        <Button onClick={() => navigate(-1)}>← Back</Button>
      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search by from, to, or date...."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {loading ? (
        <p>Loading...</p>
      ) : filteredLetters.length === 0 ? (
        <p>No letters found</p>
      ) : (
        <>
          <table className="table table-hover table-bordered mt-3">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>From</th>
                <th>To</th>
                <th>Date</th>
                <th>PDF</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((letter) => (
                <tr key={letter.id}>
                  <td>{letter.id}</td>
                  <td>{letter.from}</td>
                  <td>{letter.to}</td>
                  <td>{letter.date}</td>
                  <td>
                    <a
                      href={letter.latter_url}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: theme.primary }}
                    >
                      View Letter
                    </a>
                  </td>

                  <td>
                    <button
                      className="btn btn-sm btn-warning me-1"
                      onClick={() => {
                        setEditingLetter(letter);
                        setIsEditModalOpen(true);
                      }}
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      className="btn btn-sm btn-info me-1"
                      onClick={() => openPassengerModal(letter.passengers)}
                    >
                      <FiEye />
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDeleteTrip(letter.id)}
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <nav className="d-flex justify-content-center mt-3">
            <ul className="pagination">
              <li
                className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  Prev
                </button>
              </li>
              {[...Array(totalPages).keys()].map((_, index) => (
                <li
                  key={index}
                  className={`page-item ${
                    currentPage === index + 1 ? "active" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(index + 1)}
                  >
                    {index + 1}
                  </button>
                </li>
              ))}
              <li
                className={`page-item ${
                  currentPage === totalPages ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        passengers={selectedPassengers}
        theme={theme}
        onSave={fetchAllLetters}
      />

      <TripEditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        letter={editingLetter}
        theme={theme}
        onSave={fetchAllLetters}
      />
    </div>
  );
};

export default DriverTripDetails;
