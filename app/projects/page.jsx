import React from 'react'

const projects = [
  {
    id: 1,
    title: "Road Infrastructure Development",
    description: "Construction and repair of village roads to improve connectivity",
    status: "In Progress",
    budget: "₹25,00,000",
    completion: 65
  },
  {
    id: 2,
    title: "Water Supply System",
    description: "Installation of clean drinking water facilities across the village",
    status: "Completed",
    budget: "₹18,50,000",
    completion: 100
  },
  {
    id: 3,
    title: "Solar Street Lights",
    description: "Installation of eco-friendly solar-powered street lighting",
    status: "Planning",
    budget: "₹12,75,000",
    completion: 15
  },
  {
    id: 4,
    title: "Waste Management",
    description: "Implementation of sustainable waste management system",
    status: "In Progress",
    budget: "₹15,00,000",
    completion: 40
  },
  {
    id: 5,
    title: "Public Toilets Construction",
    description: "Building hygienic public toilets in high-traffic areas",
    status: "Completed",
    budget: "₹5,00,000",
    completion: 100
  },
  {
    id: 6,
    title: "Community Hall Renovation",
    description: "Upgrading community center for public meetings and events",
    status: "In Progress",
    budget: "₹9,00,000",
    completion: 55
  },
  {
    id: 7,
    title: "Primary School Upgrade",
    description: "Adding smart classes and renovating school infrastructure",
    status: "In Progress",
    budget: "₹10,00,000",
    completion: 70
  },
  {
    id: 8,
    title: "Rainwater Harvesting",
    description: "Setting up systems to conserve rainwater for agricultural use",
    status: "Planning",
    budget: "₹7,50,000",
    completion: 10
  },
  {
    id: 9,
    title: "Village Electrification",
    description: "Improving electrical infrastructure and reducing outages",
    status: "Completed",
    budget: "₹22,00,000",
    completion: 100
  },
  {
    id: 10,
    title: "Health Sub-Center Setup",
    description: "Establishing a sub-center for basic health and maternity services",
    status: "Planning",
    budget: "₹14,50,000",
    completion: 5
  },
  {
    id: 11,
    title: "Panchayat Office Digitization",
    description: "Installing computer systems and online record management",
    status: "In Progress",
    budget: "₹3,20,000",
    completion: 60
  },
  {
    id: 12,
    title: "CCTV Surveillance",
    description: "Installing security cameras in public areas for safety",
    status: "Completed",
    budget: "₹6,00,000",
    completion: 100
  },
  {
    id: 13,
    title: "Street Drainage System",
    description: "Construction of new drainage lines to prevent waterlogging",
    status: "In Progress",
    budget: "₹11,00,000",
    completion: 50
  },
  {
    id: 14,
    title: "Village Library Setup",
    description: "Creating a reading and resource center for students",
    status: "Completed",
    budget: "₹2,50,000",
    completion: 100
  },
  {
    id: 15,
    title: "Bus Stop Shelter",
    description: "Constructing covered shelters at main bus stops",
    status: "Completed",
    budget: "₹1,75,000",
    completion: 100
  },
  {
    id: 16,
    title: "Playground Development",
    description: "Leveling land and adding play equipment for children",
    status: "In Progress",
    budget: "₹4,80,000",
    completion: 35
  },
  {
    id: 17,
    title: "Skill Training Center",
    description: "Vocational training for unemployed youth and women",
    status: "Planning",
    budget: "₹8,50,000",
    completion: 20
  },
  {
    id: 18,
    title: "Tree Plantation Drive",
    description: "Planting trees along roadsides and open areas",
    status: "Completed",
    budget: "₹90,000",
    completion: 100
  },
  {
    id: 19,
    title: "Animal Shelter Facility",
    description: "Providing safe shelter for stray and abandoned animals",
    status: "In Progress",
    budget: "₹6,30,000",
    completion: 45
  },
  {
    id: 20,
    title: "Roadside Vendor Stalls",
    description: "Creating legal vending zones for small businesses",
    status: "Completed",
    budget: "₹3,75,000",
    completion: 100
  },
  {
    id: 21,
    title: "Wi-Fi Zones for Students",
    description: "Free internet access points near schools and libraries",
    status: "Planning",
    budget: "₹2,20,000",
    completion: 5
  },
  {
    id: 22,
    title: "Emergency Helpline Center",
    description: "Setting up a village-level helpline for emergencies",
    status: "Planning",
    budget: "₹1,50,000",
    completion: 0
  },
  {
    id: 23,
    title: "Village Beautification Project",
    description: "Painting walls, murals, and adding seating areas",
    status: "In Progress",
    budget: "₹3,10,000",
    completion: 30
  },
  {
    id: 24,
    title: "Public Drinking Water Fountains",
    description: "Installing water dispensers at public places",
    status: "Completed",
    budget: "₹2,80,000",
    completion: 100
  }
];


const page = () => {
  return (
    <div className='pt-15 bg-gradient-to-br from-gray-800 via-slate-400 to-sky-200'>
        <section className="py-17 px-5 md:px-15">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-400">Development Projects</h2>
            <button className="text-green-700 font-medium hover:underline">View All Projects</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(project => (
              <div key={project.id} className="bg-white/30 rounded-xl shadow-md overflow-hidden border border-gray-400 hover:shadow-lg transition duration-300">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-gray-800">{project.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${project.status === 'Completed' ? 'bg-green-100 text-green-800' : project.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-500 mb-1">
                      <span>Progress</span>
                      <span>{project.completion}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full">
                      <div 
                        className={`h-full rounded-full ${project.completion === 100 ? 'bg-green-500' : 'bg-blue-500'}`} 
                        style={{ width: `${project.completion}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Budget: {project.budget}</span>
                    <button className="text-green-700 text-sm font-medium hover:underline">Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      
    </div>
  )
}

export default page
