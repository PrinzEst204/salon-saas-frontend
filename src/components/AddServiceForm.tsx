import { createService } from "../services/api"
import { useState } from "react";



interface AddServiceFormProps {
    onServiceAdded: () => void;
}

const AddServiceForm = ({
    onServiceAdded,
}: AddServiceFormProps) => {


    //Error, success, and Loading message for created services using useState
const [message, setMessage] = useState("");
const [messageType, setMessageType] = useState<"success" | "error">("success");

    //handles form submission
const handleSubmit = async (formData: FormData) => {

    try {

    const name = formData.get("name");
    const category = formData.get("category");
    const price = formData.get("price");
    const duration = formData.get("duration");

    await createService({
        salonId: "6afd80f73df49fd18831d768",
        name: String(name),
        category: String(category),
        price: Number(price),
        duration: Number(duration),
    });

    //created successfully message
    setMessage("Service created successfully");
    setMessageType("success");

    setTimeout(() => {
        setMessage("");
    }, 3000);



    onServiceAdded()

    } catch (error) {
    console.error("Failed to create service", error);

    //Failed to create service message
    setMessage("Failed to create service. Please try again. ");
    setMessageType("error");
}};


    return (
        <div className="bg-white rounded-xl p-6 shadow-sm">


            {message && (
                <div
                className={`mb-4 rounded-lg p-3 text-sm ${
                    messageType === "success"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
                >
                    {message}
                    </div>
            )}


            <h2 className="text-xl font-bold text-gray-900 mb-4">
                Add Service
            </h2>

            <form action= {handleSubmit} className="space-y-4">

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Service Name
                    </label>

                    <input
                    type="text"
                    name="name"
                    placeholder="e.g. Haircut"
                    className="w-full border border-gray-300 rounded-lg p-3"
                    required
                    />
                </div>


                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Category
                    </label>

                    <input
                    type="text"
                    name="category"
                    placeholder="e.g. Hair"
                    className="w-full border border-gray-300 rounded-lg p-3"
                    />
                </div>

                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Price
                    </label>

                    <input
                     type="number"
                    name="price"
                    placeholder="e.g. 6000"
                    className="w-full border border-gray-300 rounded-lg p-3"
                    />
                </div>

                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Duration (minutes)
                    </label>

                    <input
                    type="number"
                    name="duration"
                    placeholder="e.g. 45"
                    className="w-full border border-gray-300 rounded-lg p-3"
                    />
                </div>

                <button
                    type="submit"
                    className="bg-gray-900 text-white px-5 py-3 rounded-lg hover:bg-gray-800"
                >
                        Add Service
                </button>
            </form>
        </div>
    );
};

 export default AddServiceForm