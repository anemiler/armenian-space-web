// src/pages/JobListingsPage.jsx
import React, { useState } from "react";
import "../styles/job.css";
import { Search, MapPin, Clock, DollarSign, Building, Heart, Filter } from "lucide-react";


function getTypeColor(type) {
  switch (type) {
    case "full-time":
      return "badge-green";
    case "part-time":
      return "badge-blue";
    case "freelance":
      return "badge-purple";
    case "contract":
      return "badge-orange";
    default:
      return "badge-gray";
  }
}

export function JobListingsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  const jobs = [
    {
      id: "1",
      title: "Senior Software Engineer",
      company: "Tech Armenia LLC",
      location: "Los Angeles, CA",
      type: "full-time",
      category: "Technology",
      salary: "$85,000 - $120,000",
      description:
        "Join our growing tech team to build innovative solutions for the Armenian community. Looking for an experienced developer with React and Node.js skills.",
      postedDate: "2 days ago",
      featured: true,
    },
    {
      id: "2",
      title: "Restaurant Manager",
      company: "Ararat Restaurant",
      location: "Glendale, CA",
      type: "full-time",
      category: "Hospitality",
      salary: "$50,000 - $65,000",
      description:
        "Experienced restaurant manager needed for our family-owned Armenian restaurant. Must speak Armenian and have strong leadership skills.",
      postedDate: "1 day ago",
      featured: true,
    },
    {
      id: "3",
      title: "Graphic Designer",
      company: "Creative Studio",
      location: "Burbank, CA",
      type: "part-time",
      category: "Design",
      salary: "$25 - $35/hour",
      description:
        "Creative designer needed for marketing materials and brand identity projects. Portfolio required.",
      postedDate: "3 days ago",
    },
    {
      id: "4",
      title: "Accountant",
      company: "Armenian CPA Firm",
      location: "Pasadena, CA",
      type: "full-time",
      category: "Finance",
      salary: "$55,000 - $70,000",
      description:
        "CPA firm seeking detail-oriented accountant with tax preparation experience. Armenian language skills preferred.",
      postedDate: "1 week ago",
    },
    {
      id: "5",
      title: "Sales Representative",
      company: "Import Export Co.",
      location: "Los Angeles, CA",
      type: "full-time",
      category: "Sales",
      salary: "$40,000 + Commission",
      description:
        "Dynamic sales professional needed for international trade company. Bilingual Armenian-English required.",
      postedDate: "4 days ago",
    },
    {
      id: "6",
      title: "Web Developer",
      company: "Digital Agency",
      location: "Hollywood, CA",
      type: "freelance",
      category: "Technology",
      salary: "$50 - $80/hour",
      description:
        "Freelance web developer for various client projects. WordPress and custom development experience needed.",
      postedDate: "5 days ago",
    },
  ];

  const categories = [
    "all",
    "Technology",
    "Hospitality",
    "Design",
    "Finance",
    "Sales",
    "Healthcare",
    "Education",
  ];
  const locations = [
    "all",
    "Los Angeles, CA",
    "Glendale, CA",
    "Burbank, CA",
    "Pasadena, CA",
    "Hollywood, CA",
  ];
  const jobTypes = ["all", "full-time", "part-time", "freelance", "contract"];

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || job.category === selectedCategory;
    const matchesLocation = selectedLocation === "all" || job.location === selectedLocation;
    const matchesType = selectedType === "all" || job.type === selectedType;

    return matchesSearch && matchesCategory && matchesLocation && matchesType;
  });

  return (
    <div className="min-h-screen pt-8 joblistings-page">
      <section className="header-section">
        <div className="containerr">
          <div className="text-center mb-8">
            <h1 className="title">Find Your Perfect Job</h1>
            <p className="subtitle">
              Discover opportunities with Armenian businesses and community partners across Los Angeles
            </p>
          </div>

          {/* Search and Filters */}
          <div className="card search-card">
            <div className="search-content">
              <div className="search-input-wrapper">
                <Search className="icon-search" />
                <input
                  type="text"
                  placeholder="Search jobs, companies, or keywords..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </option>
                ))}
              </select>

              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="filter-select"
              >
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location === "all" ? "All Locations" : location}
                  </option>
                ))}
              </select>

              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="filter-select"
              >
                {jobTypes.map((type) => (
                  <option key={type} value={type}>
                    {type === "all"
                      ? "All Types"
                      : type.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Job Results */}
      <section className="results-section">
        <div className="container">
          <div className="results-header">
            <div>
              <h2 className="results-count">{filteredJobs.length} Jobs Found</h2>
              {searchTerm && <p className="search-term-text">Results for "{searchTerm}"</p>}
            </div>
            <div className="sort-info">
              <Filter className="icon-filter" />
              <span>Sort by: Most Recent</span>
            </div>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="card no-results-card">
              <div className="no-results-content">
                <Search className="icon-no-results" />
                <h3>No jobs found</h3>
                <p>Try adjusting your search criteria or filters</p>
                <button
                  className="btn-clear-filters"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                    setSelectedLocation("all");
                    setSelectedType("all");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="jobs-list">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className={`card job-card ${job.featured ? "job-featured" : ""}`}
                >
                  <div className="job-content">
                    <div className="job-icon">
                      <Building />
                    </div>
                    <div className="job-info">
                      <div className="job-header">
                        <div>
                          <h3 className="job-title">{job.title}</h3>
                          {job.featured && <span className="badge badge-featured">Featured</span>}
                          <p className="job-company">{job.company}</p>
                          <div className="job-meta">
                            <span className="job-location">
                              <MapPin /> {job.location}
                            </span>
                            <span className="job-posted">
                              <Clock /> {job.postedDate}
                            </span>
                            {job.salary && (
                              <span className="job-salary">
                                <DollarSign /> {job.salary}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="job-type-fav">
                          <span className={`badge ${getTypeColor(job.type)}`}>
                            {job.type.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                          </span>
                          <button className="btn-favorite" title="Favorite">
                            <Heart />
                          </button>
                        </div>
                      </div>
                      <p className="job-description">{job.description}</p>
                      <div className="job-footer">
                        <span className="badge badge-category">{job.category}</span>
                        <button className="btn-apply">Apply Now</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
