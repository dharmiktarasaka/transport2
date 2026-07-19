import React, { useState, useEffect } from 'react';
import { Mail, Phone, Calendar, Send, CheckCircle, Info } from 'lucide-react';

const QuoteForm = ({ initialService = '' }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    pickupCity: '',
    deliveryCity: '',
    goodsType: '',
    loadType: 'Full Truck Load',
    weight: '',
    pickupDate: '',
    serviceRequired: 'Commercial Goods Transport',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({
        ...prev,
        serviceRequired: initialService
      }));
    }
  }, [initialService]);

  const validate = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required for B2B dispatch';
    
    // Indian Phone format validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone Number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/\s+/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.pickupCity.trim()) newErrors.pickupCity = 'Pickup city is required';
    if (!formData.deliveryCity.trim()) newErrors.deliveryCity = 'Delivery city is required';
    if (!formData.goodsType.trim()) newErrors.goodsType = 'Goods description is required';
    if (!formData.weight.trim()) newErrors.weight = 'Approximate weight is required';
    if (!formData.pickupDate) newErrors.pickupDate = 'Pickup date is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      
      // Simulate API transit latency
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        
        /* 
          ========================================================================
          CRM, WHATSAPP, EMAIL AND API INTEGRATION HOOK:
          ========================================================================
          Here is where TARASAKA DIGITAL Solutions integrates production systems.
          
          Example implementation code:
          
          fetch('https://api.navgatitransport.demo/v1/quotes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
          })
          .then(res => res.json())
          .then(data => {
            // Push lead info to CRM (HubSpot, Zoho, Salesforce)
            // Trigger automated WhatsApp notification via Twilio / Meta Cloud API
            // Trigger confirmation emails via SendGrid or Mailgun
          })
          .catch(err => console.error("Integration failed:", err));
          
          ========================================================================
        */
        
      }, 1000);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      companyName: '',
      phone: '',
      email: '',
      pickupCity: '',
      deliveryCity: '',
      goodsType: '',
      loadType: 'Full Truck Load',
      weight: '',
      pickupDate: '',
      serviceRequired: 'Commercial Goods Transport',
      message: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-green-200 text-center shadow-lg space-y-6 max-w-xl mx-auto">
        <div className="flex justify-center">
          <div className="p-4 bg-green-50 text-green-500 rounded-full">
            <CheckCircle className="w-14 h-14" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-2xl font-black text-brand-navy">Quote Request Received!</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Thank you, <strong className="text-brand-navy">{formData.fullName}</strong>. Your quotation request for routing from <strong className="text-brand-navy">{formData.pickupCity}</strong> to <strong className="text-brand-navy">{formData.deliveryCity}</strong> has been successfully processed by the frontend demo desk.
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-left text-xs space-y-2.5">
          <div className="font-bold text-gray-700 uppercase tracking-wider text-[10px] border-b border-gray-200 pb-1.5">Submitted Details (Demo Capture)</div>
          <div><span className="text-gray-500 font-medium">B2B Company:</span> {formData.companyName}</div>
          <div><span className="text-gray-500 font-medium">Phone Number:</span> {formData.phone}</div>
          <div><span className="text-gray-500 font-medium">Material Type:</span> {formData.goodsType} ({formData.loadType})</div>
          <div><span className="text-gray-500 font-medium">Requested Service:</span> {formData.serviceRequired}</div>
          <div><span className="text-gray-500 font-medium">Pickup Schedule:</span> {formData.pickupDate}</div>
        </div>

        <p className="text-xs text-gray-500">
          In a production deployment, this submission immediately logs a CRM lead ticket and issues automatic WhatsApp and email quotes to the coordination coordinators.
        </p>

        <button
          onClick={handleReset}
          className="w-full py-3 bg-brand-navy text-white text-sm font-bold rounded-lg hover:bg-brand-navy-light transition-all duration-200"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 sm:p-8 border border-brand-grey-dark shadow-xl space-y-6 max-w-4xl mx-auto">
      <div className="flex items-start space-x-3 bg-brand-orange/5 border border-brand-orange/20 rounded-lg p-3 text-xs text-brand-orange-dark">
        <Info className="w-5 h-5 shrink-0 text-brand-orange mt-0.5" />
        <p className="leading-relaxed">
          <strong>B2B Quotation Form:</strong> Fill out the shipment details below to receive a formal quotation for commercial routes. Required fields are marked with <span className="text-red-500">*</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. johan deo"
            className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors duration-200 bg-gray-50 focus:bg-white ${
              errors.fullName ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-orange'
            }`}
          />
          {errors.fullName && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.fullName}</p>}
        </div>

        {/* Company Name */}
        <div>
          <label htmlFor="companyName" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
            Company Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="e.g. Acme Textiles Ltd."
            className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors duration-200 bg-gray-50 focus:bg-white ${
              errors.companyName ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-orange'
            }`}
          />
          {errors.companyName && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.companyName}</p>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
            Phone Number (10 Digit Mobile) <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g. 9876543210"
            className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors duration-200 bg-gray-50 focus:bg-white ${
              errors.phone ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-orange'
            }`}
          />
          {errors.phone && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.phone}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. info.tarasaka@gmail.com"
            className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors duration-200 bg-gray-50 focus:bg-white ${
              errors.email ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-orange'
            }`}
          />
          {errors.email && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.email}</p>}
        </div>

        {/* Pickup City */}
        <div>
          <label htmlFor="pickupCity" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
            Pickup City <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="pickupCity"
            name="pickupCity"
            value={formData.pickupCity}
            onChange={handleChange}
            placeholder="e.g. Ahmedabad"
            className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors duration-200 bg-gray-50 focus:bg-white ${
              errors.pickupCity ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-orange'
            }`}
          />
          {errors.pickupCity && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.pickupCity}</p>}
        </div>

        {/* Delivery City */}
        <div>
          <label htmlFor="deliveryCity" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
            Delivery City <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="deliveryCity"
            name="deliveryCity"
            value={formData.deliveryCity}
            onChange={handleChange}
            placeholder="e.g. Mumbai JNPT"
            className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors duration-200 bg-gray-50 focus:bg-white ${
              errors.deliveryCity ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-orange'
            }`}
          />
          {errors.deliveryCity && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.deliveryCity}</p>}
        </div>

        {/* Material or Goods Type */}
        <div>
          <label htmlFor="goodsType" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
            Material or Goods Type <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="goodsType"
            name="goodsType"
            value={formData.goodsType}
            onChange={handleChange}
            placeholder="e.g. Textile rolls, pharmaceutical APIs, casting moulds"
            className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors duration-200 bg-gray-50 focus:bg-white ${
              errors.goodsType ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-orange'
            }`}
          />
          {errors.goodsType && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.goodsType}</p>}
        </div>

        {/* Load Type Dropdown */}
        <div>
          <label htmlFor="loadType" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
            Load Type
          </label>
          <select
            id="loadType"
            name="loadType"
            value={formData.loadType}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm transition-colors duration-200 bg-gray-50 focus:bg-white focus:border-brand-orange"
          >
            <option value="Full Truck Load">Full Truck Load</option>
            <option value="Part Load">Part Load</option>
            <option value="Not Sure">Not Sure</option>
          </select>
        </div>

        {/* Approximate Weight */}
        <div>
          <label htmlFor="weight" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
            Approximate Weight <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="weight"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            placeholder="e.g. 5.5 Tons, 350 Kgs"
            className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors duration-200 bg-gray-50 focus:bg-white ${
              errors.weight ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-orange'
            }`}
          />
          {errors.weight && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.weight}</p>}
        </div>

        {/* Preferred Pickup Date */}
        <div>
          <label htmlFor="pickupDate" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 flex items-center">
            Preferred Pickup Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            id="pickupDate"
            name="pickupDate"
            value={formData.pickupDate}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors duration-200 bg-gray-50 focus:bg-white ${
              errors.pickupDate ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-brand-orange'
            }`}
          />
          {errors.pickupDate && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.pickupDate}</p>}
        </div>

        {/* Transport Service Required Dropdown */}
        <div className="md:col-span-2">
          <label htmlFor="serviceRequired" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
            Transport Service Required
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            value={formData.serviceRequired}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm transition-colors duration-200 bg-gray-50 focus:bg-white focus:border-brand-orange"
          >
            <option value="Commercial Goods Transport">Commercial Goods Transport</option>
            <option value="Industrial Transport">Industrial Material Transport</option>
            <option value="Express Cargo">Express Cargo Transport</option>
            <option value="Door-to-Door Delivery">Door-to-Door Goods Delivery</option>
            <option value="Warehouse Support">Warehouse & Distribution Support</option>
            <option value="Other">Other Services</option>
          </select>
        </div>

        {/* Additional Message / Special Instructions */}
        <div className="md:col-span-2">
          <label htmlFor="message" className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5">
            Special Instructions / Message (Optional)
          </label>
          <textarea
            id="message"
            name="message"
            rows="3"
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe route access, custom packing needs, or handling instruction guides..."
            className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm transition-colors duration-200 bg-gray-50 focus:bg-white focus:border-brand-orange"
          ></textarea>
        </div>

      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-brand-orange hover:bg-brand-orange-dark disabled:bg-gray-400 text-white text-sm font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.01] flex items-center justify-center space-x-2"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              <span>Calculating Quote Coordinates...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Free Quotation Request</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default QuoteForm;
