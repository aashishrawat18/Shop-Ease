import React from "react";

const Hero = ({
    title,
    subtitle,
    bgImage,
    buttonText,
    buttonLink,
    height = "h-[70vh]",
}) => {
    return (
        <section
            className={`${height} bg-cover bg-center relative flex items-center`}
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Content */}
            <div className="container mx-auto px-6 relative z-10 text-white">
                <div className="max-w-2xl space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                        {title}
                    </h1>

                    {subtitle && (
                        <p className="text-lg text-gray-200">
                            {subtitle}
                        </p>
                    )}

                    {buttonText && (
                        <a
                            href={buttonLink}
                            className="inline-block bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg font-semibold transition duration-300"
                        >
                            {buttonText}
                        </a>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Hero;