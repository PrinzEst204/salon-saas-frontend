//Creating a reusable function To communicate with our backend API endpoints
const API_URL = "https://salon-saas-22dq.onrender.com";

const apiRequest = async (
    endpoint: string,
    options?: RequestInit
) => {
    const response = await fetch( `${API_URL}${endpoint}`, options);

    if (!response.ok) {
        const errorData = await response.text()

        console.error("API Error", {
            status: response.status,
            endpoint,
            response: errorData,
        });

        throw new Error(`API request failedn${response.status}): ${errorData}`);
    }

    return response.json()
};

//Retrieve/fetch/Get services
export const getServices = async () => {
    return apiRequest(`/api/services/salon/6afd80f73df49fd18831d768`);
};


//Get customers
export const getCustomers = async () => {
    return apiRequest("/api/customers/salon/6afd80f73df49fd18831d768");
};

//get appointments
export const getAppointments = async () => {
    return apiRequest(
        "/api/appointments/salon/6afd80f73df49fd18831d768"
    );
};

//Create services
export const createService = async (serviceData: {
    salonId: string;
    name: string;
    category: string;
    price: number;
    duration: number;
    }) => {
    return apiRequest("/api/services", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(serviceData),
    });
};

//Update services
export const updateService = async (
    serviceId: string,
    serviceData: {
        name: string;
        category: string;
        price: number;
        duration: number;
    }
) => {
    return apiRequest(`/api/services/${serviceId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(serviceData),
    });
};

//Delete Service
export const deleteService = async (serviceId: string) => {
    return apiRequest(`/api/services/${serviceId}`, {
        method: "DELETE",
    });
};

export default apiRequest;