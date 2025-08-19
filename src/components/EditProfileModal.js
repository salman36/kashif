import React, { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import companyService from "../services/companyService"; // adjust path as needed
import { toast, ToastContainer } from "react-toastify";
const EditProfileModal = ({ show, handleClose }) => {
  const [admin, setAdmin] = useState({ name: "", email: "" });
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);

  // Load admin data from localStorage
  useEffect(() => {
    const storedAdmin = JSON.parse(localStorage.getItem("admin"));
    if (
      storedAdmin &&
      storedAdmin.user &&
      Object.keys(storedAdmin.user).length > 0
    ) {
      setAdmin(storedAdmin.user);
      setFormData({
        name: storedAdmin.user.name || "",
        email: storedAdmin.user.email || "",
      });
    }
  }, [show]);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit update
  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await companyService.updateAdminProfile({
        id: admin.id,
        name: formData.name,
        email: formData.email,
      });

      if (result.success) {
        const updatedAdmin = { ...admin, ...formData };
        localStorage.setItem("admin", JSON.stringify({ user: result.data }));

        toast.success("Profile updated successfully");
        handleClose();
      } else {
        toast.error("Failed to update profile");
      }
    } catch (error) {
      toast.error("An error occurred while updating the profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Edit Profile</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose} disabled={loading}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSubmit} disabled={loading}>
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default EditProfileModal;
