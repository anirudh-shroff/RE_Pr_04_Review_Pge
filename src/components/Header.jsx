const Header = () => {
    return (
        <div className="flex justify-between items-center p-2 lg:p-3 lg:border-b border-b-slate-300">

            {/* Left - Logo / Hamburger */}
            <div className="flex-shrink-0 flex items-center gap-3">
                <div className="lg:hidden text-xl">
                    <i className="cursor-pointer ri-menu-line"></i>
                </div>
                <div className="bg-yellow-300 px-4 py-2 rounded-2xl">
                    <a href="#">
                        <img
                            className="w-16 lg:w-24"
                            src="./images/fk-mp-c815b6.svg"
                            alt="logo"
                        />
                    </a>
                </div>
            </div>

            {/* Center - Search Input (desktop only) */}
            <div className="flex-1 mx-4 lg:mx-8 hidden lg:block">
                <div className="relative">
                    <input
                        type="text"
                        className="rounded-lg w-full border border-slate-300 px-3 py-1.5 pr-9 focus:outline-none focus:ring-1 focus:ring-slate-400"
                        placeholder="Search..."
                    />
                    <i className="ri-search-line absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400"></i>
                </div>
            </div>

            {/* Right - Icons */}
            <div className="flex-shrink-0">
                <div className="flex gap-4 text-xl items-center">
                    <div className="lg:hidden">
                        <i className="cursor-pointer ri-search-line"></i>
                    </div>
                    <div className="hidden lg:inline-block">
                        <i className="cursor-pointer ri-user-line"></i>
                    </div>
                    <div className="hidden lg:inline-block">
                        <i className="cursor-pointer ri-heart-line"></i>
                    </div>
                    <div>
                        <i className="cursor-pointer ri-shopping-cart-line"></i>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Header;