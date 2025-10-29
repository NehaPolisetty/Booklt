import { useState, useEffect } from "react";
import axios from "axios";
import { API_BASE } from "../config";
import ExperienceCard from "../components/ExperienceCard";

interface Experience {
  _id: string;
  title: string;
  location: string;
  price: number;
  imageUrl: string;
}

const HomePage = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const response = await axios.get(`${API_BASE}/api/experiences`);
        setExperiences(response.data);
      } catch (err) {
        console.error("Error fetching experiences:", err);
        setError("Failed to load experiences. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  if (loading) {
    return <div className="text-center p-12">Loading experiences...</div>;
  }

  if (error) {
    return <div className="text-center p-12 text-red-600">{error}</div>;
  }

  if (experiences.length === 0) {
    return <div className="text-center p-12">No experiences available.</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {experiences.map((exp) => (
        <ExperienceCard
          key={exp._id}
          id={exp._id}
          title={exp.title}
          location={exp.location}
          price={exp.price}
          imageUrl={exp.imageUrl}
        />
      ))}
    </div>
  );
};

export default HomePage;
