//Define the data our component should expect
interface DashboardCardProps {
    title: string;
    value: number;
    type: "number" | "currency"; //Union type(means type can only be one of these two)
}

//Components receives the expected data as props
const DashboardCard = ({ title, value, type= "number" }: DashboardCardProps ) => {

    //Revenue type set to local currency(ngn)
    const formattedValue = type === "currency" ? new Intl.NumberFormat("en-NG",{

        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0,
    }).format(value) : value;


    return (
        <div className="bg-white rounded-xl p-6 shadow-sm">

            <p className="text-gray-500 text-sm">
                {title}
            </p>

            <h3 className="text-3xl font-bold text-gray-900 mt-2">

              {formattedValue}
            </h3>
            
        </div>
    );
};

export default DashboardCard;