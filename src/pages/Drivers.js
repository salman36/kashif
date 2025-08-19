import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { FiEdit2, FiTrash2, FiPlus, FiEye } from "react-icons/fi";
import driverService from "../services/driverService";
import companyService from "../services/companyService";
import { useTheme } from "../context/ThemeContext";
import "react-toastify/dist/ReactToastify.css";

const Drivers = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [drivers, setDrivers] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [currentDriver, setCurrentDriver] = useState(null);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
  const [formData, setFormData] = useState({
    name: "",
    company_id: "",
    akama_number: "",
    phone_number: "",
    car_number: "",
    car_model: "",
    password: "",
    can_generate_kashf: false,
    can_generate_aqd: false,
    status: "active",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const driversResponse = await driverService.getAllDrivers(pagination.current);
        setDrivers(driversResponse.data.data || driversResponse.data);
        setPagination({
          current: driversResponse.data.current_page,
          pageSize: driversResponse.data.per_page,
          total: driversResponse.data.total,
        });

        const companiesResponse = await companyService.getAllCompanies();
        setCompanies(companiesResponse.data || companiesResponse);
      } catch (error) {
        toast.error(error.message || "Failed to fetch data");
        if (error.response?.status === 401) {
          localStorage.removeItem("authToken");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [pagination.current]);

  const resetForm = () => {
    setFormData({
      name: "",
      company_id: "",
      akama_number: "",
      phone_number: "",
      car_number: "",
      car_model: "",
      password: "",
      can_generate_kashf: false,
      can_generate_aqd: false,
      status: "active",
    });
    setCurrentDriver(null);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleEdit = (driver) => {
    setCurrentDriver(driver);
    setFormData({
      name: driver.name,
      company_id: driver.company_id,
      akama_number: driver.akama_number,
      phone_number: driver.phone_number,
      car_number: driver.car_number,
      car_model: driver.car_model,
      password: "",
      can_generate_kashf: Boolean(driver.can_generate_kashf),
      can_generate_aqd: Boolean(driver.can_generate_aqd),
      status: driver.status,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let response;
      if (currentDriver) {
        response = await driverService.updateDriver(currentDriver.id, formData);
        setDrivers(drivers.map((d) => (d.id === currentDriver.id ? response.data : d)));
      } else {
        response = await driverService.createDriver(formData);
        setDrivers([response.data, ...drivers]);
      }
      toast.success(response.message);
      resetForm();
      setShowForm(false);
    } catch (error) {
      toast.error(error.message || "Failed to save driver");
      if (error.response?.status === 401) {
        localStorage.removeItem("authToken");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this driver?")) {
      try {
        await driverService.deleteDriver(id);
        setDrivers(drivers.filter((d) => d.id !== id));
        toast.success("Driver deleted successfully");
      } catch (error) {
        toast.error(error.message || "Failed to delete driver");
      }
    }
  };

  const filteredDrivers = drivers.filter((d) => {
    const term = searchTerm.toLowerCase();
    return (
      d.name.toLowerCase().includes(term) ||
      d.akama_number.toLowerCase().includes(term) ||
      d.car_number.toLowerCase().includes(term) ||
      d.company?.name.toLowerCase().includes(term)
    );
  });

  return (
    <div className="container py-4">
      <ToastContainer />
      {!showForm ? (
        <>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2>User Management</h2>
            <button className="btn btn-primary" onClick={() => { resetForm(); setShowForm(true); }}><FiPlus /> Add User</button>
          </div>

          <input type="text" className="form-control mb-3" placeholder="Search drivers..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

          {loading ? (
            <div className="text-center">Loading drivers...</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th>Sn#</th>
                    <th>Name</th>
                    <th>Company</th>
                    <th>Akama Number</th>
                    <th>Phone</th>
                    <th>Car Number</th>
                    <th>Model</th>
                    <th>Kashf</th>
                    <th>Aqd</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDrivers.length > 0 ? (
                    filteredDrivers.map((d, i) => (
                      <tr key={d.id}>
                        <td>{i + 1}</td>
                        <td>{d.name}</td>
                        <td>{d.company?.name || "N/A"}</td>
                        <td>{d.akama_number}</td>
                        <td>{d.phone_number}</td>
                        <td>{d.car_number}</td>
                        <td>{d.car_model}</td>
                        <td>{d.can_generate_kashf ? "Yes" : "No"}</td>
                        <td>{d.can_generate_aqd ? "Yes" : "No"}</td>
                        <td>{d.status}</td>
                        <td>
                          <button className="btn btn-sm btn-info me-1" onClick={() => navigate(`/driver/trips/${d.id}`)}><FiEye /></button>
                          <button className="btn btn-sm btn-warning me-1" onClick={() => handleEdit(d)}><FiEdit2 /></button>
                          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(d.id)}><FiTrash2 /></button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="11" className="text-center">No drivers found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </>
      ) : (
        <div>
          <h2>{currentDriver ? "Edit User" : "Add User"}</h2>
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Name</label>
              <input type="text" name="name" className="form-control" value={formData.name} onChange={handleInputChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Company</label>
              <select name="company_id" className="form-select" value={formData.company_id} onChange={handleInputChange} required>
                <option value="">Select Company</option>
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label">Akama Number</label>
              <input type="text" name="akama_number" className="form-control" value={formData.akama_number} onChange={handleInputChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Phone Number</label>
              <input type="text" name="phone_number" className="form-control" value={formData.phone_number} onChange={handleInputChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Car Number</label>
              <input type="text" name="car_number" className="form-control" value={formData.car_number} onChange={handleInputChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Car Model</label>
              <input type="text" name="car_model" className="form-control" value={formData.car_model} onChange={handleInputChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Password</label>
              <input type="password" name="password" className="form-control" value={formData.password} onChange={handleInputChange} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Status</label>
              <select name="status" className="form-select" value={formData.status} onChange={handleInputChange}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="col-12">
              <label className="form-label">Permissions</label>
              <div className="form-check">
                <input className="form-check-input" type="checkbox" name="can_generate_kashf" checked={formData.can_generate_kashf} onChange={handleInputChange} />
                <label className="form-check-label">Can Generate Kashf</label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="checkbox" name="can_generate_aqd" checked={formData.can_generate_aqd} onChange={handleInputChange} />
                <label className="form-check-label">Can Generate Aqd</label>
              </div>
            </div>
            <div className="col-12 d-flex gap-2">
              <button type="submit" className="btn btn-primary">{loading ? "Saving..." : currentDriver ? "Update" : "Create"}</button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Drivers;
