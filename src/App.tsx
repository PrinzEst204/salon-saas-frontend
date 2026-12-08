import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import DashboardCard from "./components/DashboardCard";
import Header from "./components/Header";
import { deleteService,
         getAppointments,
         getCustomers, getServices, updateService } from "./services/api";
import  AddServiceForm  from "./components/AddServiceForm";

interface DashboardCardData {
  title: string;
  value: number;
  type: "number" | "currency";
}

//Creating Service interface
interface Service {
  _id: string;
  salonId: string;
  name: string;
  category: string;
  price: number;
  duration: number;
}

//Creating appointment interface
interface Appointment {
  _id: string;
  salonId: string;
  customerId: string;
  serviceId: string;
  appointmentDate: string;
  status: "booked" | "cancelled";
}




const App = () => {

  //Storing the service in React State
  const [services, setServices] = useState<Service[]>([]);

  //Customer State
  const [customers, setCustomers] = useState([]);

  //Appointment State
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  //Updated service state(to know which service was updated)
  const [editingServiceId, setEditingServiceId] = useState<string | null >(null)


  //Calculating Todays Revenue
  //logic(keep only booked, today appointments. 
  //find service attached to each appointment, Get its price
  //Add all price together to get todays revenue)
const todaysRevenue = appointments.filter(
  (appointment) => 
    appointment.status === "booked" &&
   new
   Date(appointment.appointmentDate).toLocaleDateString("en-NG") ===
   new
   Date().toLocaleDateString("en-NG")
)
.reduce((total, appointment) => {
  const service = services.find(
    (service) => service._id === appointment.serviceId
  );

  return total + (service?.price ?? 0);
}, 0);



  //Create dashboard data array(fake, no db) 
  const dashboardCards: DashboardCardData[] = [
    {
      title: "Appointments",
      value: appointments.length,
      type: "number",
    },
    {
      title: "Customers",
      value: customers.length,
       type: "number",
    },
    {
      title: "Services",
      value: services.length,
       type: "number",
    },
    {
      title: "Today's Revenue",
      value: todaysRevenue,
      type: "currency",
    },
  ];


//Calling Get function in the react app with useEffect

    const loadData = async () => {
      const services = await getServices();
      const customers = await getCustomers();
      const appointments = await getAppointments();

      setServices(services);
      setCustomers(customers);
      setAppointments(appointments);
    };
    useEffect(() => {
       loadData();
  }, []);

  const editingService = services.find( (service) => service._id === editingServiceId );
  


  return (
    <div className="flex">
      <Sidebar/>

      <main className="flex-1 p-8 bg-gray-100 min-h-screen">
        <Header salonName="Azure Beauty Salon"/>

       
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6"> 

        {dashboardCards.map((card) => (
          <DashboardCard
          key={card.title}
          title={card.title}
          value={card.value}
          type={card.type}
          />
        ))}

        </div>



  <AddServiceForm onServiceAdded={loadData}/>


   <div className="mt-8">

    <h2 className="text-xl font-bold text-gray-900 mb-4">
      Services
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      {services.map((service) => (
        <div
          key={service._id} 
          
          className="bg-white rounded-xl p-5 shadow-sm">

            <h3 className="text-lg font-semibold text-gray-900">
              {service.name}
            </h3>

            <p className="text-gray-500 mt-1">
              {service.duration} minutes
            </p>

            <p className="text-lg font-bold text-gray-900 mt-3">
              #
              {service.price.toLocaleString()}
            </p>

            {editingService && editingService._id === service._id && (

              <div className="mt-4">

                {/* Update API function(so that Our API Gets the edited values from the form,
                Sends them to your backend, Updates the service in MongoDb, calls loadData(
                to get the updated services, Closes the edit form)) */}

               <form
               action={async(formData) => {

                try {

                  await 

                   updateService(editingService._id, {
                name: String(formData.get("name")),
                category: String(formData.get("category")),
                price: Number(formData.get("price")),
                duration: Number(formData.get("duration")),
               });

               const freshServices = await getServices()

               setServices([...freshServices]);

               setEditingServiceId(null)
                }catch (error) {
                  console.error("Failed to update service:", error)
                }
               }}

               className="mt-4 space-y-3"
               >
                
                  <p className="text-gray-500 mt-1">
                Name
                </p>

                <input
                type="text"
                name="name"
                defaultValue={editingService.name}
                className="w-full border border-gray-300 rounded-lg p-3"
                placeholder="Service Name"/>

                  <p className="text-gray-500 mt-1">
               Category
                </p>

                 <input
                type="text"
                name="category"

                defaultValue={editingService.category}
                className="w-full border border-gray-300 rounded-lg p-3"
                placeholder="Category"/>

                  <p className="text-gray-500 mt-1">
                Price
                </p>

                 <input
                type="number"
                name="price"

                defaultValue={editingService.price}
                className="w-full border border-gray-300 rounded-lg p-3"
                placeholder="Price"/>

                  <p className="text-gray-500 mt-1">
                Duration
                </p>

                 <input
                type="number"
                name="duration"

                defaultValue={editingService.duration}
                className="w-full border border-gray-300 rounded-lg p-3"
                placeholder="Duration(minutes)"/>


            {/* Update services button */}
                <button
                type="submit"
                className="bg-gray-900 text-white px-5 py-3 rounded-lg hover:bg-gray-800"
                >
                  Save Changes
                  </button>

               </form>


              </div>
            )}

           {/* Edit Services button */}
            <button
            type="button"
            onClick={() => {
              setEditingServiceId(service._id)
              console.log("Editing Service", service._id)
             }}
            className="text-sm text-blue-600 hover:text-blue-800 p-4">
              Edit
            </button>

            {/* Delete Services button */}
            <button
              type="button"
              onClick={async () => {
                const confirmed = window.confirm(
                  "Are you sure you want to delete this service?"
                );

                if (!confirmed) {
                  return;
                }

                try {
                  await deleteService(service._id);

                  const freshServices = await getServices()
                  setServices([...freshServices]);
                }catch(error) {
                  console.error("Failed to delete service:", error);
                }
              }}
              className="text-sm text-red-600 hover:text-red-800"
              >Delete
            </button>


          </div>
      ))}
      
    </div>
  </div>

        </main>
  
    </div>
   );
};

export default App;