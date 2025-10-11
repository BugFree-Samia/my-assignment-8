const Banner = () => {
    return (
        <section className="w-full bg-gray-100 text-center mt-20">
            {/* Heading */}
            <h1 className="text-3xl md:text-5xl font-bold">
                We Build <br /> <span className="text-purple-600">Productive</span> Apps
            </h1>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter,
                and more exciting. Our goal is to turn your ideas into digital experiences that truly
                make an impact.
            </p>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-6 flex-wrap">
                <a
                    href="https://play.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-xl shadow-md flex items-center gap-2"
                >
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                        alt="Play Store"
                        className="h-8"
                    />
                </a>
                <a
                    href="https://www.apple.com/app-store/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-xl shadow-md flex items-center gap-2"
                >
                    <img
                        src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                        alt="App Store"
                        className="h-8"
                    />
                </a>
            </div>

            {/* Center Phone Image */}
            <div className="mt-10 flex justify-center">
                <img
                    src="https://i.ibb.co.com/FbmvbxF9/hero.png"
                    alt="App Preview"
                    className="w-[600px]"
                />
            </div>

            {/* Stats Section */}
            <div className="mt-0 bg-gradient-to-r from-purple-500 to-indigo-500 text-white py-12  shadow-lg">
                <h1 className="text-4xl font-bold mb-5">Trusted by Millions, Built for You</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Card 1 */}
                    <div>
                        <p className="text-sm text-gray-300">Total Downloads</p>
                        <h2 className="text-4xl font-bold mt-2 mb-2">29.6M</h2>
                        <p className="text-sm text-gray-300">21% More Than Last Month</p>
                    </div>
                    {/* Card 2 */}
                    <div>
                        <p className="text-sm text-gray-300">Total Reviews</p>
                        <h2 className="text-4xl font-bold mt-2 mb-2">906K</h2>
                        <p className="text-sm text-gray-300">46% More Than Last Month</p>
                    </div>
                    {/* Card 3 */}
                    <div>
                        <p className="text-sm text-gray-300">Active Apps</p>
                        <h2 className="text-4xl font-bold mt-2 mb-2">132+</h2>
                        <p className="text-sm text-gray-300">31 New Last Month</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;