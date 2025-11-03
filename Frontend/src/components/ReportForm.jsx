import React, { useState } from 'react';
import './ReportForm.css'; // We'll add styling next

function ReportForm() {
  // --- State to hold our form data ---
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [message, setMessage] = useState(''); // For user feedback

  // --- Function to get GPS location ---
  const handleGetLocation = (e) => {
    e.preventDefault(); // Prevent form submission
    setMessage('Getting location...');
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ latitude, longitude });
          setMessage('Location captured!');
        },
        (error) => {
          console.error("Error getting location:", error);
          setMessage('Error: Could not get location. Please allow permissions.');
        }
      );
    } else {
      setMessage('Error: Geolocation is not supported by your browser.');
    }
  };

  // --- Function to handle the file input ---
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // --- Function to handle the final form submission ---
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !image || !location) {
      setMessage('Error: Title, image, and location are required.');
      return;
    }
    
    // This is where we will send data to the backend API
    console.log('Submitting Report:');
    console.log({ title, description, image, location });
    
    setMessage('Report submitted successfully! (DEMO)');
    // TODO: Clear the form
  };

  return (
    <div className="report-form-container">
      <h2>Submit a New Report</h2>
      <form onSubmit={handleSubmit}>
        
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            placeholder="e.g., 'Broken Street Light on Main St'"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description (Optional)</label>
          <textarea
            id="description"
            rows="5"
            placeholder="Please provide more details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="image">Upload Photo</label>
          <input
            type="file"
            id="image"
            accept="image/*"
            onChange={handleImageChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Location</label>
          <button onClick={handleGetLocation} className="location-button">
            Get My Current Location
          </button>
          {location && (
            <p className="location-text">
              Location Captured: {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
            </p>
          )}
        </div>

        {/* --- Feedback Message --- */}
        {message && <p className="form-message">{message}</p>}

        <button type="submit" className="submit-button">
          Submit Report
        </button>
      </form>
    </div>
  );
}

export default ReportForm;