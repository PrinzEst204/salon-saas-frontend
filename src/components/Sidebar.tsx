const Sidebar = () => {

    //Creating a javascript array for the Sidebar nav links to avoid repetition
    //means:Telling React to go through every item in this array and create/generate the JSX for it
    const navigationItems = [
        "Overview",
        "Appointments",
        "Customers",
        "Services",
    ];

    return (

        <aside className="w-64 min-h-screen bg-gray-900 text-white p-6">

            <h1 className="text-2xl font-bold p-6">Azure Beauty</h1>

            <nav className="space-y-2">

                {navigationItems.map((item) => (

                    <a key={item}//Gives each generated React element a unique key
                     href="#" className="block p-3
                    rounded-lg hover:bg-gray-800">
                        {item}
                    </a>
                ))}         
            </nav>
        </aside>
    );
};

export default Sidebar;