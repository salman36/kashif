// DriverLatter.js
import React, { useState, useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import driverService from "../../services/driverService";
import { Button } from "../../components/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import { getCities, getDrivers } from "../../services/adminService";
import { FiEye, FiEdit2, FiTrash2, FiX } from "react-icons/fi"; // Make sure this import is at the top

// Passenger Modal (Editable)

const PassengerModal = ({ isOpen, onClose, passengers, theme, onSave }) => {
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



// Trip Edit Modal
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
        driver_id: letter.driver_id || "",
        from: letter.from || "",
        to: letter.to || "",
        date: letter.date || "",
      });
    }
  }, [letter]);

  useEffect(() => {
    getCities().then((res) => res.success && setCities(res.data));
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      await driverService.update_trip(letter.id, form);
      toast.success("Trip updated");
      onSave();
      onClose();
    } catch {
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
              <label>From</label>
              <select
                className="form-control"
                value={form.from}
                onChange={(e) => handleChange("from", e.target.value)}
              >
                <option value="">Select</option>
                {cities.map((c) => (
                  <option key={c.id} value={c.city_name}>
                    {c.city_name}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label>To</label>
              <select
                className="form-control"
                value={form.to}
                onChange={(e) => handleChange("to", e.target.value)}
              >
                <option value="">Select</option>
                {cities.map((c) => (
                  <option key={c.id} value={c.city_name}>
                    {c.city_name}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label>Date</label>
              <input
                type="date"
                className="form-control"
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
const DriverLatter = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [letters, setLetters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedPassengers, setSelectedPassengers] = useState([]);
  const [selectedLetter, setSelectedLetter] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const fetchLetters = async () => {
    try {
      setLoading(true);
      const driver = JSON.parse(localStorage.getItem("driverInfo"));
      const res = await driverService.getDriverLetters(driver.id);
      if (res.success) setLetters(res.data);
    } catch {
      toast.error("Error fetching letters");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLetters();
  }, []);

  const filteredLetters = letters.filter((letter) =>
    [letter.from, letter.to, letter.date].some((val) =>
      val?.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredLetters.length / itemsPerPage);
  const currentItems = filteredLetters.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="container py-4" style={{ color: theme.textColor }}>
      <ToastContainer />
      <div className="d-flex justify-content-between mb-3">
        <h3>Driver Letters</h3>
        <Button onClick={() => navigate("/driver/add-passenger")}>
          Add New
        </Button>
      </div>

      <input
        className="form-control mb-3"
        placeholder="Search by from, to, or date..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setCurrentPage(1);
        }}
      />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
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
                      View
                    </a>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-1"
                      onClick={() => {
                        setSelectedLetter(letter);
                        setEditModalOpen(true);
                      }}
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      className="btn btn-sm btn-info me-1"
                      onClick={() => {
                        setSelectedPassengers(letter.passengers);
                        setModalOpen(true);
                      }}
                    >
                      <FiEye />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <nav className="d-flex justify-content-center">
            <ul className="pagination">
              <li
                className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                >
                  Prev
                </button>
              </li>
              {[...Array(totalPages).keys()].map((i) => (
                <li
                  key={i}
                  className={`page-item ${
                    currentPage === i + 1 ? "active" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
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
                  onClick={() =>
                    setCurrentPage((p) => Math.min(p + 1, totalPages))
                  }
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </>
      )}

      {/* Modals */}
      <PassengerModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        passengers={selectedPassengers}
        theme={theme}
        onSave={fetchLetters}
      />

      <TripEditModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        letter={selectedLetter}
        theme={theme}
        onSave={fetchLetters}
      />
    </div>
  );
};

export default DriverLatter;
