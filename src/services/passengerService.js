import axios from 'axios';

const API_URL = process.env.REACT_APP_API_BASE_URL+'/passengers';

export const createMultiple = async (passengers, trip) => {
    const token = localStorage.getItem('driverToken');
    const driverInfo = localStorage.getItem('driverInfo');
    const driver = JSON.parse(driverInfo);

    const formData = new FormData();

    // Step 1: Append file blobs
    await appendPassengerFiles(passengers, formData);

    // Step 2: Append normal passenger fields
    passengers.forEach((passenger, index) => {
        formData.append(`passengers[${index}][driver_id]`, driver.id);
        formData.append(`passengers[${index}][remarks]`, passenger.remarks);
        formData.append(`passengers[${index}][date]`, passenger.date);
        formData.append(`passengers[${index}][id_type]`, passenger.id_type);
        formData.append(`passengers[${index}][id_number]`, passenger.id_number);

        if (passenger.nationality) {
            formData.append(`passengers[${index}][nationality]`, passenger.nationality);
        }
        if (passenger.first_name) {
            formData.append(`passengers[${index}][first_name]`, passenger.first_name);
        }
        if (passenger.full_name) {
            formData.append(`passengers[${index}][full_name]`, passenger.full_name);
        }
    });
    formData.append(`trip['driver_id']`, driver.id);
    formData.append(`trip['to']`, trip.to);
    formData.append(`trip['from']`, trip.from);
    formData.append(`trip['date']`, trip.date);


    // Debug log to ensure files are added
    for (let [key, value] of formData.entries()) {
        console.log(`${key}:`, value instanceof File ? value.name : value);
    }

    try {
        const response = await axios.post(API_URL, formData, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'multipart/form-data' // ❌ This breaks the boundary auto-generation
            }
        });
        return response.data;
    } catch (error) {
        console.error('Upload failed:', error.response?.data || error.message);
        throw error;
    }
};

async function appendPassengerFiles(passengerList, formData) {
    for (const [index, passenger] of passengerList.entries()) {
        // image_preview → visa_form_path
        if (
            passenger.image_preview &&
            typeof passenger.image_preview === "string" &&
            passenger.image_preview.startsWith("blob:")
        ) {
            try {
                const response = await fetch(passenger.image_preview);
                const blob = await response.blob();
                const file = new File([blob], `visa_form_${index}.jpg`, { type: blob.type });
                formData.append(`passengers[${index}][visa_form_path]`, file);
            } catch (error) {
                console.error(`Failed to fetch visa_form_path for passenger ${index}`, error);
            }
        }
    }
}






// Single passenger creation
export const createPassenger = async (passenger) => {
    const token = localStorage.getItem('driverToken');
    const formData = new FormData();

    // Append all fields directly without nesting
    Object.entries(passenger).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
            formData.append(key, value);
        }
    });

    try {
        console.log('post request data:' + formData)
        const response = await axios.post(API_URL, formData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error creating passenger:', error);
        throw error;
    }
};

export const getCities = async () => {
    try {
        const token = localStorage.getItem('driverToken');
        const response = await axios.get(`${API_URL}/cities`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching passenger:', error);
        throw error;
    }
};
export const getPassenger = async (id) => {
    try {
        const token = localStorage.getItem('driverToken');
        const response = await axios.get(`${API_URL}/${id}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching passenger:', error);
        throw error;
    }
};

export const updatePassenger = async (id, passengerData) => {
    try {
        const token = localStorage.getItem('driverToken');
        const response = await axios.put(`${API_URL}/${id}`, passengerData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error updating passenger:', error);
        throw error;
    }
};