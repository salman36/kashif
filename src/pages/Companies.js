import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiEdit2, FiTrash2, FiPlus, FiX } from "react-icons/fi";
import companyService from "../services/companyService";
import { useTheme } from "../context/ThemeContext";
import "bootstrap/dist/css/bootstrap.min.css";

const Companies = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [currentCompany, setCurrentCompany] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    letterhead_img: null,
    footer_img: null,
    status: "active",
  });
  const [previewLetterhead, setPreviewLetterhead] = useState("");
  const [previewFooter, setPreviewFooter] = useState("");

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const data = await companyService.getAllCompanies();
        setCompanies(data.data || data);
      } catch (error) {
        toast.error("Failed to load companies");
        if (error.response?.status === 401) {
          localStorage.removeItem("authToken");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchCompanies();
  }, [navigate]);

  const resetForm = () => {
    setFormData({
      name: "",
      letterhead_img: null,
      footer_img: null,
      status: "active",
    });
    setPreviewLetterhead("");
    setPreviewFooter("");
    setCurrentCompany(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    const file = files[0];
    if (file) {
      setFormData({ ...formData, [name]: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        if (name === "letterhead_img") setPreviewLetterhead(reader.result);
        if (name === "footer_img") setPreviewFooter(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = (company) => {
    setCurrentCompany(company);
    setFormData({
      name: company.name,
      letterhead_img: null,
      footer_img: null,
      status: company.status,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("status", formData.status);
    if (formData.letterhead_img)
      formDataToSend.append("letterhead_img", formData.letterhead_img);
    if (formData.footer_img)
      formDataToSend.append("footer_img", formData.footer_img);

    try {
      let response;
      if (currentCompany) {
        response = await companyService.updateCompany(
          currentCompany.id,
          formDataToSend
        );
        setCompanies((prev) =>
          prev.map((c) => (c.id === currentCompany.id ? response.data : c))
        );
        toast.success(response.message);
      } else {
        response = await companyService.createCompany(formDataToSend);
        setCompanies((prev) => [...prev, response.data]);
        toast.success(response.message);
      }
      resetForm();
      setModalOpen(false);
    } catch (error) {
      toast.error(error.message || "Error saving company");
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
        await companyService.deleteCompany(id);
        setCompanies((prev) => prev.filter((c) => c.id !== id));
        toast.success("Company deleted");
      } catch (error) {
        toast.error("Error deleting company");
      }
    }
  };

  const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="container py-4"
      style={{ backgroundColor: theme.background }}
    >
      <ToastContainer />

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
        <h2 className="mb-3 mb-md-0">Company Management</h2>
        <button
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setModalOpen(true);
          }}
        >
          <FiPlus className="me-2" /> Add Company
        </button>
      </div>

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search companies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="text-center text-muted">Loading companies...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-light">
              <tr>
                <th>Sn#</th>
                <th>Name</th>
                <th>Letterhead</th>
                <th>Footer</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCompanies.length ? (
                filteredCompanies.map((company, index) => (
                  <tr key={company.id}>
                    <td>{index + 1}</td>
                    <td>{company.name}</td>
                    <td>
                      {company.letterhead_img ? (
                        <a
                          href={company.letterhead_img}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-outline-secondary"
                        >
                          View
                        </a>
                      ) : (
                        "N/A"
                      )}
                    </td>
                    <td>
                      {company.footer_img ? (
                        <a
                          href={company.footer_img}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-outline-secondary"
                        >
                          View
                        </a>
                      ) : (
                        "N/A"
                      )}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          company.status === "active"
                            ? "bg-success"
                            : "bg-secondary"
                        }`}
                      >
                        {company.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-primary me-2"
                        onClick={() => handleEdit(company)}
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(company.id)}
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">
                    No companies found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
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
                  {currentCompany ? "Edit Company" : "Add Company"}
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
                    <label className="form-label">Company Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-select"
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Letterhead Image</label>
                    <input
                      type="file"
                      className="form-control"
                      name="letterhead_img"
                      onChange={handleFileChange}
                    />
                    {previewLetterhead && (
                      <img
                        src={previewLetterhead}
                        alt="Preview"
                        className="img-thumbnail mt-2"
                        style={{ maxHeight: "100px" }}
                      />
                    )}
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Footer Image</label>
                    <input
                      type="file"
                      className="form-control"
                      name="footer_img"
                      onChange={handleFileChange}
                    />
                    {previewFooter && (
                      <img
                        src={previewFooter}
                        alt="Preview"
                        className="img-thumbnail mt-2"
                        style={{ maxHeight: "100px" }}
                      />
                    )}
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={loading}
                  >
                    {loading
                      ? "Saving..."
                      : currentCompany
                      ? "Update Company"
                      : "Create Company"}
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

export default Companies;
