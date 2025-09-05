import React, { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Form data submitted:', formData);


    setIsSubmitted(true);

 
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      message: ''
    });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 1000); // Hide after 4 seconds
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  return (
    <div className="bg-gray-50">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900">Contact Us</h1>
          <p className="mt-4 text-lg text-gray-600">
            We'd love to hear from you. Whether you have a question about our auctions, listings, or anything else, our team is ready to answer all your questions.
          </p>
        </div>

        <div className="mt-12 bg-white shadow-lg rounded-lg overflow-hidden lg:grid lg:grid-cols-2 lg:gap-4">
          <div className="py-8 px-6 sm:p-10">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
           
              <div>
                <label htmlFor="full-name" className="sr-only">Full name</label>
                <input type="text" name="fullName" id="full-name" className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md" placeholder="Full name" value={formData.fullName} onChange={handleChange} required />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Email</label>
                <input id="email" name="email" type="email" className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md" placeholder="Email address" value={formData.email} onChange={handleChange} required />
              </div>
              <div>
                <label htmlFor="phone" className="sr-only">Phone</label>
                <input type="text" name="phone" id="phone" className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md" placeholder="Phone number (Optional)" value={formData.phone} onChange={handleChange} />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Message</label>
                <textarea id="message" name="message" rows="4" className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-blue-500 focus:border border-gray-300 rounded-md" placeholder="Your message" value={formData.message} onChange={handleChange} required></textarea>
              </div>

              {/* 4. Conditionally render the success message */}
              {isSubmitted && (
                <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-md">
                  <p>✅ Thank you! Your message has been sent successfully.</p>
                </div>
              )}

              <div>
                <button type="submit" className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  Submit
                </button>
              </div>
            </form>
          </div>

          <div className="py-8 px-6 bg-gray-100 sm:p-10">
            {/* --- Contact Info section remains the same --- */}
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Our Information</h2>
            <div className="space-y-6 text-gray-600">
              <p>123 Auction Lane<br />Real Estate City, 12345</p>
              <p><strong>Email:</strong> contact@proauctions.com</p>
              <p><strong>Phone:</strong> (123) 456-7890</p>
              <p><strong>Business Hours:</strong><br />Monday - Friday: 9am - 6pm<br />Saturday: 10am - 4pm</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


