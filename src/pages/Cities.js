import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiEdit2, FiTrash2, FiPlus,FiX } from "react-icons/fi";
import companyService from "../services/companyService";
import { useTheme } from "../context/ThemeContext";
import "bootstrap/dist/css/bootstrap.min.css";

const Cites = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [cites, setCites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [currentCity, setCurrentCity] = useState(null);
  const [formData, setFormData] = useState({ city_name: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchCites = async () => {
      try {
        const data = await companyService.getAllCites();
        setCites(data.data || data);
      } catch (error) {
        toast.error("Failed to load cities");
        if (error.response?.status === 401) {
          localStorage.removeItem("authToken");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchCites();
  }, [navigate]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const resetForm = () => setFormData({ city_name: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleEdit = (city) => {
    setCurrentCity(city);
    setFormData({ city_name: city.city_name });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formDataToSend = new FormData();
    formDataToSend.append("city_name", formData.city_name);

    try {
      let response;
      if (currentCity) {
        response = await companyService.updateCity(
          currentCity.id,
          formDataToSend
        );
        setCites((prev) =>
          prev.map((c) => (c.id === currentCity.id ? response.data : c))
        );
        toast.success(response.message);
      } else {
        response = await companyService.createCity(formDataToSend);
        setCites((prev) => [...prev, response.data]);
        toast.success(response.message);
      }
      resetForm();
      setModalOpen(false);
    } catch (error) {
      toast.error(error.message || "Error saving city");
      if (error.response?.status === 401) {
        localStorage.removeItem("authToken");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await companyService.deleteCity(id);
        setCites((prev) => prev.filter((c) => c.id !== id));
        toast.success("City deleted");
      } catch (error) {
        toast.error("Error deleting city");
      }
    }
  };

  const filteredCites = cites.filter((city) =>
    city.city_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredCites.length / itemsPerPage);
  const paginatedCites = filteredCites.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div
      className="container py-4"
      style={{ backgroundColor: theme.background }}
    >
      <ToastContainer />

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
        <h2 className="mb-3 mb-md-0">City Management</h2>
        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setModalOpen(true);
          }}
        >
          <FiPlus className="me-2" /> Add City
        </button>
      </div>

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search Cities..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="text-center text-muted">Loading Cities...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-light">
              <tr>
                <th>Sn#</th>
                <th>Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCites.length ? (
                paginatedCites.map((city, index) => (
                  <tr key={city.id}>
                    <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                    <td>{city.city_name}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-primary me-2"
                        onClick={() => handleEdit(city)}
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(city.id)}
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center">
                    No cities found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {totalPages > 1 && (
            <nav className="d-flex justify-content-center">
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
          )}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div
              className="modal-content"
              style={{
                backgroundColor: theme.background,
                color: theme.textColor,
              }}
            >
              <div className="modal-header">
                <h5 className="modal-title">
                  {currentCity ? "Edit City" : "Add City"}
                </h5>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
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
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">City Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="city_name"
                      value={formData.city_name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={loading}
                  >
                    {loading
                      ? "Saving..."
                      : currentCity
                      ? "Update City"
                      : "Create City"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cites;
