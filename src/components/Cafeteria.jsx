import React from 'react';


const facilitiesData = [
  {
    
    imageUrl: 'https://tse1.mm.bing.net/th/id/OIP.jtyEhwRGqRjXHe-hgUOu5wHaGg?rs=1&pid=ImgDetMain&o=7&rm=3', 
    title: 'World Class Library',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet.',
    
  },
  {
    
    imageUrl: 'https://th.bing.com/th/id/OIP.7In6ZPtOVVacC16K467bFQHaEK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
    title: 'Largest Play Ground',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet.',
  },
  {
    
    imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.pISnUiQhoSGuse_R0QIHwgHaFW?rs=1&pid=ImgDetMain&o=7&rm=3',
    title: 'Cafeteria',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet.',
  },
];


const FacilityCard = ({ imageUrl, title, description }) => {
  return (
    <div className="flex flex-col items-center bg-white p-4 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
      
      {/* Image Container */}
      <div className="w-full h-48 overflow-hidden rounded-lg mb-4">
        <img
          src={imageUrl}
          alt={title}
          
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-gray-800 mt-2 mb-2 text-center">
        {title}
      </h3>
      <p className="text-sm text-gray-500 text-center px-2">
        {description}
      </p>
      
    </div>
  );
};


const FacilitiesCardSection = () => {
  return (
    <div className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Our Facilities
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facilitiesData.map((facility, index) => (
            <FacilityCard
              key={index}
              imageUrl={facility.imageUrl}
              title={facility.title}
              description={facility.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FacilitiesCardSection;