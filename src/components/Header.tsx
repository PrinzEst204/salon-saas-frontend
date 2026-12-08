interface HeaderProps {
    salonName: string;
}

const Header = ({ salonName }: HeaderProps) => {
    return (
        <header className="flex items-center justify-between mb-8">

            <div>
                <p className="text-sm text-gray-500">Welcome back</p>

                <h2 className="text-2xl font-bold text-gray-900">
                    {salonName}
                </h2>
            </div>

            <div className="w-10 h-10 rounded-full bg-gray-900 text-white
            flex items-center justify-center font-bold">
                AB
            </div>

        </header>
    );
};

export default Header;