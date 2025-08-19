import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Button } from "../components/Button";
import FormRow from "../components/FormRow";
import { Input, Select, FileInput, Textarea } from "../components/Form";
import { Modal } from "../components/Modal";
import {
  createMultiple,
  getCities,
  getDrivers,
} from "../services/adminService";
import { useNavigate } from "react-router-dom";
import PdfPreview from "./driver/PdfPreview";

const AddPassengerForm = () => {
  const navigate = useNavigate();
  const pdfRef = useRef();
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);
  const [tripAdded, setTripAdded] = useState(false);
  const [locationOptions, setLocationOptions] = useState([]);
  const [driversData, setDriversData] = useState([]);
  const [driverOptions, setDriverOptions] = useState([]);
  const [loadingLocations, setLoadingLocations] = useState(false);
  const [loadingDrivers, setLoadingDriver] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [customFrom, setCustomFrom] = useState(false);
  const [customTo, setCustomTo] = useState(false);
  const [numberOfPassengers, setNumberOfPassengers] = useState(1);
  const [isSaving, setIsSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Trip form state
  const [tripFormData, setTripFormData] = useState({
    driver_id: "",
    from: "",
    to: "",
    date: new Date().toISOString().split("T")[0],
  });

  // Passenger forms state - array of passenger forms
  const [passengerForms, setPassengerForms] = useState([
    {
      remarks: "",
      id_number: "",
      nationality: "",
      full_name: "",
      visa_form_path: null,
      image_preview: null,
    },
  ]);

  // Passenger list from localStorage
  const [passengerList, setPassengerList] = useState(() => {
    const storedPassengers = localStorage.getItem("passengers");
    return storedPassengers ? JSON.parse(storedPassengers) : [];
  });

  // Fetch locations and drivers
  useEffect(() => {
    const fetchLocations = async () => {
      setLoadingLocations(true);
      try {
        const cities = await getCities();
        setLocationOptions(cities.data || cities);
      } catch (error) {
        toast.error("Failed to load locations");
        console.error("Error fetching locations:", error);
      } finally {
        setLoadingLocations(false);
      }
    };

    const fetchDrivers = async () => {
      setLoadingDriver(true);
      try {
        const drivers = await getDrivers();
        setDriverOptions(drivers.data || drivers);
        setDriversData(
          (drivers.data || drivers).map((driver) => ({
            value: String(driver.id),
            label: driver.name,
          }))
        );
      } catch (error) {
        toast.error("Failed to load Drivers");
        console.error("Error fetching Drivers:", error);
      } finally {
        setLoadingDriver(false);
      }
    };

    fetchLocations();
    fetchDrivers();
  }, []);

  // Handle trip input changes
  const handleTripInputChange = (e) => {
    const { name, value } = e.target;
    setTripFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle passenger input changes for a specific passenger
  const handlePassengerInputChange = (index, e) => {
    const { name, value } = e.target;
    setPassengerForms((prevForms) => {
      const newForms = [...prevForms];
      newForms[index] = {
        ...newForms[index],
        [name]: value,
      };
      return newForms;
    });
  };

  // Handle file upload for image for a specific passenger
  const handleFileChange = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      setPassengerForms((prevForms) => {
        const newForms = [...prevForms];
        newForms[index] = {
          ...newForms[index],
          visa_form_path: file,
          image_preview: URL.createObjectURL(file),
        };
        return newForms;
      });
    }
  };

  // Add Trip
  const handleAddTrip = async (e) => {
    e.preventDefault();
    if (!tripFormData.from || !tripFormData.to || !tripFormData.date) {
      toast.error("Please fill all trip details");
      return;
    }

    setLoading(true);
    setSelectedTrip(tripFormData);
    setTripAdded(true);

    // Initialize passenger forms based on number of passengers
    const initialForms = Array(numberOfPassengers)
      .fill()
      .map(() => ({
        remarks: "",
        id_number: "",
        nationality: "",
        full_name: "",
        visa_form_path: null,
        image_preview: null,
      }));

    setPassengerForms(initialForms);

    // Fetch driver info from API
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_BASE_URL}/drivers/${tripFormData.driver_id}`
      );
      if (!response.ok) throw new Error("Failed to fetch driver info");
      const driverData = await response.json();
      localStorage.setItem("driverInfoData", JSON.stringify(driverData.data));
      toast.success("Trip added successfully! Now you can add passengers.");
    } catch (error) {
      toast.error("Failed to fetch driver information");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Save all passengers at once
  const handleSaveAllPassengers = (e) => {
    e.preventDefault();

    // Validate all passenger forms
    for (let i = 0; i < passengerForms.length; i++) {
      const form = passengerForms[i];
      if (!form.full_name || !form.id_number || !form.nationality) {
        toast.error(`Please fill all required fields for Passenger ${i + 1}`);
        return;
      }
    }

    setLoading(true);

    // Create passenger objects with trip details
    const newPassengers = passengerForms.map((form, index) => ({
      ...form,
      tripDetails: selectedTrip,
      id: Date.now() + index,
      image_base64: form.image_preview,
    }));

    localStorage.setItem("passengers", JSON.stringify(newPassengers));
    setPassengerList(newPassengers);
    toast.success("All passengers saved successfully!");
    setLoading(false);
  };

  // Edit passenger data - populate the forms
  const handleEditPassengers = () => {
    if (passengerList.length === 0) return;

    // Create forms from passenger list
    const editForms = passengerList.map((passenger) => ({
      remarks: passenger.remarks,
      id_number: passenger.id_number,
      nationality: passenger.nationality,
      full_name: passenger.full_name,
      visa_form_path: null,
      image_preview: passenger.image_base64,
    }));

    setPassengerForms(editForms);
    setNumberOfPassengers(passengerList.length);
    toast.success("Passenger data loaded for editing");
  };

  // Delete passenger data
  const handleDeletePassenger = (id) => {
    if (window.confirm("Are you sure you want to delete this passenger?")) {
      const updatedPassengerList = passengerList.filter(
        (passenger) => passenger.id !== id
      );
      localStorage.setItem("passengers", JSON.stringify(updatedPassengerList));
      setPassengerList(updatedPassengerList);
      toast.success("Passenger deleted successfully!");
    }
  };

  const handleFinalSave = async () => {
    if (passengerList.length === 0) {
      toast.error("Please add passengers before saving");
      return;
    }

    setIsSaving(true);
    try {
      await createMultiple(passengerList, selectedTrip);
      toast.success("Passengers saved successfully!");
      const driver_selected_id = selectedTrip.driver_id;
      localStorage.removeItem("passengers");
      localStorage.removeItem("selectedTrip");
      setPassengerList([]);
      navigate("/driver/trips/" + driver_selected_id);
    } catch (error) {
      toast.error("Failed to save passengers. Please try again.");
      console.error("Error saving passengers:", error);
    } finally {
      setIsSaving(false);
    }
  };

  // Get driver info from localStorage
  const driverInfoData = localStorage.getItem("driverInfoData");
  const driver = driverInfoData ? JSON.parse(driverInfoData) : null;
  const trip = selectedTrip || {};
  const passengers = passengerList || [];
  const qrUrl = "https://example.com/qr-data";
  const headerImg = driver?.company?.letterhead_img || "";
  const footerImg = driver?.company?.footer_img || "";
  const ekadBase64 = driver?.company?.ekad || "";
  const kashifBase64 = driver?.company?.kashif || "";

  // Styles
  const styles = {
    container: {
      padding: "0 1rem",
      backgroundColor: theme.background,
      maxWidth: "auto",
      margin: "0 auto",
      position: "relative",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "2rem",
    },
    title: {
      fontSize: "1.5rem",
      fontWeight: "bold",
      margin: 0,
      color: theme.textColor,
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
      marginBottom: "2rem",
    },
    imagePreview: {
      maxWidth: "50px",
      maxHeight: "50px",
      marginTop: "1rem",
      borderRadius: "4px",
    },
    passengerGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      gap: "1.5rem",
      marginTop: "2rem",
    },
    passengerCard: {
      border: `1px solid ${theme.borderColor}`,
      padding: "1.2rem",
      borderRadius: "8px",
      backgroundColor: theme.cardBackground,
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      transition: "transform 0.2s",
      "&:hover": {
        transform: "translateY(-3px)",
      },
    },
    passengerImage: {
      width: "60px",
      height: "60px",
      borderRadius: "4px",
      objectFit: "cover",
      marginRight: "1rem",
    },
    passengerHeader: {
      display: "flex",
      alignItems: "center",
      marginBottom: "0.8rem",
    },
    passengerName: {
      fontWeight: "bold",
      margin: 0,
      color: theme.textColor,
      fontSize: "1.1rem",
    },
    passengerDetail: {
      fontSize: "0.9rem",
      margin: "0.4rem 0",
      color: theme.subTextColor,
    },
    buttonGroup: {
      display: "flex",
      gap: "0.5rem",
      marginTop: "1.2rem",
      flexWrap: "wrap",
    },
    actionButton: {
      flex: 1,
      minWidth: "100px",
    },
    tripInfo: {
      backgroundColor: theme.cardBackground,
      padding: "1rem",
      borderRadius: "8px",
      marginBottom: "2rem",
      border: `1px solid ${theme.borderColor}`,
    },
    passengerFormContainer: {
      backgroundColor: theme.cardBackground,
      padding: "0.5rem",
      borderRadius: "8px",
      marginBottom: "0.5rem",
      border: `1px solid ${theme.borderColor}`,
    },
    passengerFormHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "0.1rem",
      paddingBottom: "0.5rem",
      borderBottom: `1px solid ${theme.borderColor}`,
    },
  };

  const actualDrivers = driversData.filter((driver) => driver.value);
  const selectedDriver = actualDrivers.find(
    (driver) => String(driver.value) === String(selectedTrip?.driver_id)
  );

  return (
    <div style={styles.container}>
      <ToastContainer />
      <div style={styles.header}>
        <h1 style={styles.title}>Passenger Management</h1>
        <Button onClick={() => window.history.back()} theme={theme}>
          Back
        </Button>
      </div>

      {/* Trip Form - Only show if trip hasn't been added yet */}
      {!tripAdded && (
        <form onSubmit={handleAddTrip} style={styles.form}>
          <h2 style={{ color: theme.textColor }}>Trip Details</h2>
          <FormRow>
            <Select
              label="Driver *"
              name="driver_id"
              value={tripFormData.driver_id}
              onChange={handleTripInputChange}
              options={[
                { value: "", label: "Select Driver" },
                ...driverOptions.map((driver) => ({
                  value: driver.id,
                  label: driver.name,
                })),
              ]}
              required
              theme={theme}
            />

            {/* From Field */}
            {!customFrom ? (
              <Select
                label="From *"
                name="from"
                value={tripFormData.from}
                onChange={handleTripInputChange}
                options={[
                  { value: "", label: "Select City" },
                  ...locationOptions.map((city) => ({
                    value: city.city_name,
                    label: city.city_name,
                  })),
                ]}
                required
                theme={theme}
              />
            ) : (
              <Input
                label="From *"
                name="from"
                type="text"
                value={tripFormData.from}
                onChange={handleTripInputChange}
                required
                theme={theme}
              />
            )}

            {/* To Field */}
            {!customTo ? (
              <Select
                label="To *"
                name="to"
                value={tripFormData.to}
                onChange={handleTripInputChange}
                options={[
                  { value: "", label: "Select City" },
                  ...locationOptions.map((city) => ({
                    value: city.city_name,
                    label: city.city_name,
                  })),
                ]}
                required
                theme={theme}
              />
            ) : (
              <Input
                label="To *"
                name="to"
                type="text"
                value={tripFormData.to}
                onChange={handleTripInputChange}
                required
                theme={theme}
              />
            )}

            <Input
              label="Date"
              name="date"
              type="date"
              value={tripFormData.date}
              onChange={handleTripInputChange}
              required
              min={new Date().toISOString().split("T")[0]}
              theme={theme}
            />

            <Input
              label="Number of Passengers *"
              name="number_of_passengers"
              type="number"
              min="1"
              max="15"
              value={numberOfPassengers}
              onChange={(e) => {
                const val = e.target.value;

                // Allow empty string while typing
                if (val === "") {
                  setNumberOfPassengers("");
                } else {
                  const num = parseInt(val, 10);

                  // Only update if within valid range
                  if (!isNaN(num) && num <= 15) {
                    setNumberOfPassengers(num);
                  }
                }
              }}
              onBlur={() => {
                let num = parseInt(numberOfPassengers, 10);

                // Fix value if out of bounds or empty
                if (isNaN(num) || num < 1) num = 1;
                if (num > 15) num = 15;

                setNumberOfPassengers(num);
              }}
              required
              theme={theme}
            />

          </FormRow>

          <Button
            type="submit"
            fullWidth
            loading={loading}
            style={{ marginTop: "1rem" }}
            theme={theme}
          >
            Add Trip
          </Button>
        </form>
      )}

      {/* Show trip information if trip has been added */}
      {tripAdded && selectedTrip && (
        <div style={styles.tripInfo}>
          <h3 style={{ color: theme.textColor, marginBottom: "0.5rem" }}>
            Current Trip
          </h3>
          <p style={styles.passengerDetail}>
            <strong>Driver:</strong>{" "}
            {selectedDriver ? selectedDriver.label : "N/A"}
          </p>
          <p style={styles.passengerDetail}>
            <strong>From:</strong> {selectedTrip.from}
          </p>
          <p style={styles.passengerDetail}>
            <strong>To:</strong> {selectedTrip.to}
          </p>
          <p style={styles.passengerDetail}>
            <strong>Date:</strong> {selectedTrip.date}
          </p>
          <p style={styles.passengerDetail}>
            <strong>Passengers:</strong> {passengerList.length}/
            {numberOfPassengers}
          </p>
        </div>
      )}

      {/* Passenger Forms - Only show if trip has been added */}
      {tripAdded && (
        <>
          <form onSubmit={handleSaveAllPassengers} style={styles.form}>
            <h2 style={{ color: theme.textColor }}>
              Passenger Details ({passengerForms.length} passengers)
            </h2>

            {passengerForms.map((form, index) => (
              <div key={index} style={styles.passengerFormContainer}>
                <div style={styles.passengerFormHeader}>
                  <h3 style={{ color: theme.textColor, margin: 0 }}>
                    Passenger {index + 1}
                  </h3>
                </div>

                <FormRow>
                  <Input
                    label="Full Name *"
                    name="full_name"
                    value={form.full_name}
                    onChange={(e) => handlePassengerInputChange(index, e)}
                    required
                    theme={theme}
                  />
                  <Input
                    label="ID Number *"
                    name="id_number"
                    value={form.id_number}
                    onChange={(e) => handlePassengerInputChange(index, e)}
                    required
                    theme={theme}
                  />
                  <Input
                    label="Nationality *"
                    name="nationality"
                    value={form.nationality}
                    onChange={(e) => handlePassengerInputChange(index, e)}
                    required
                    theme={theme}
                  />
                  <Textarea
                    label="Remarks"
                    name="remarks"
                    value={form.remarks}
                    onChange={(e) => handlePassengerInputChange(index, e)}
                    required={false}
                    placeholder="Enter your remarks here..."
                    rows={3}
                  />
                  <FileInput
                    label="Visa Form/Image"
                    name="visa_form_path"
                    onChange={(e) => handleFileChange(index, e)}
                    accept="image/*,.pdf"
                    theme={theme}
                  />
                  {form.image_preview && (
                    <img
                      src={form.image_preview}
                      alt="Preview"
                      style={styles.imagePreview}
                    />
                  )}
                </FormRow>
              </div>
            ))}

            <div
              style={{
                display: "flex",
                gap: "0.1rem",
                marginTop: "0.1rem",
                textAlign: "center",
              }}
            >
              <Button type="submit" loading={loading} theme={theme}>
                Save All Passengers
              </Button>

              {passengerList.length > 0 && (
                <Button
                  onClick={handleEditPassengers}
                  variant="secondary"
                  theme={theme}
                >
                  Edit Passengers
                </Button>
              )}
            </div>
          </form>

          {/* Passenger List */}
          {passengerList.length > 0 && (
            <>
              <h2 style={{ color: theme.textColor, marginBottom: "1rem" }}>
                Saved Passengers
              </h2>
              <div style={styles.passengerGrid}>
                {passengerList.map((passenger, index) => (
                  <div key={passenger.id} style={styles.passengerCard}>
                    <div style={styles.passengerHeader}>
                      {passenger.image_base64 && (
                        <img
                          src={passenger.image_base64}
                          alt="Passenger"
                          style={styles.passengerImage}
                        />
                      )}
                      <div>
                        <h3 style={styles.passengerName}>
                          Passenger {index + 1}
                        </h3>
                        <p style={styles.passengerDetail}>
                          {passenger.full_name}
                        </p>
                      </div>
                    </div>
                    <p style={styles.passengerDetail}>
                      <strong>ID:</strong> {passenger.id_number}
                    </p>
                    <p style={styles.passengerDetail}>
                      <strong>Nationality:</strong> {passenger.nationality}
                    </p>
                    <p style={styles.passengerDetail}>
                      <strong>Remarks:</strong> {passenger.remarks}
                    </p>

                    <div style={styles.buttonGroup}>
                      <Button
                        size="small"
                        variant="danger"
                        onClick={() => handleDeletePassenger(passenger.id)}
                        theme={theme}
                        style={styles.actionButton}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {passengerList.length > 0 && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "1rem",
                marginTop: "1rem",
              }}
            >
              <Button onClick={() => setModalOpen(true)} theme={theme}>
                PDF Preview
              </Button>
              <Button
                onClick={handleFinalSave}
                loading={isSaving}
                theme={theme}
              >
                {isSaving ? "Saving..." : "Final Save"}
              </Button>
            </div>
          )}
        </>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Preview"
        theme={theme}
        size="xl"
      >
        <div>
          <div ref={pdfRef}>
            <PdfPreview
              driver={driver}
              trip={selectedTrip}
              passengers={passengerList}
              qrUrl={qrUrl}
              headerImg={headerImg}
              footerImg={footerImg}
              ekadBase64={ekadBase64}
              kashifBase64={kashifBase64}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddPassengerForm;
