import React, { useEffect, useState } from "react";
const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer); 
  }, []);

  if (!isLoading) return null; 

  return (
    <div className="loader-overlay">
      <div className="loader"></div>
    </div>
  );
};

export default Preloader;
