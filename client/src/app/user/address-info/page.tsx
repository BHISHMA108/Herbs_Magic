"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import Modal from "@/components/Modal";

interface Address {
  _id?: string;  
  flat: string;
  street: string;
  pincode: string;
  fullName: string;
  contact: string;
  email?: string;
  addressType: string;
  defaultAddress: boolean;
}

const AddAddressPage = () => {
  const [addresses, setAddresses] = useState<Address[]>([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showModal, setShowModal] = useState(false);


  const [newAddress, setNewAddress] = useState<Address>({
    flat: "",
    street: "",
    pincode: "",
    fullName: "",
    contact: "",
    email: "",
    addressType: "Home",
    defaultAddress: false,
  });

  // Check if screen is mobile
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Removed useEffect for showModal as showModal is not defined

  const fetchAddresses = async () => {
    try {
      const response = await axios.get<Address[]>("/api/addresses");
      setAddresses(response.data);
    } catch (error) {
      console.error("❌ Error fetching addresses:", error);
    }
  };


  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setNewAddress((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showModal]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { _id, ...addressData } = newAddress; 

      const response = await axios.post<Address>(
        "/api/addresses", 
        addressData
      );
      
      if (response.status === 201) {
        alert("✅ Address saved successfully!");
        fetchAddresses();
        setNewAddress({
          flat: "",
          street: "",
          pincode: "",
          fullName: "",
          contact: "",
          email: "",
          addressType: "Home",
          defaultAddress: false,
        });
        setShowModal(false);
      }
    } catch (error) {
      console.error("🚨 Error saving address:", error);
      alert("❌ Something went wrong. Check console.");
    }
  };

  const handleEdit = (address: Address) => {
    setNewAddress(address);
    setShowModal(true);
  };

  const handleDelete = async (_id?: string) => {
    if (!_id) return;
    
    try {
      await axios.delete(`/api/addresses/?id=${_id}`);
      fetchAddresses();
    } catch (error) {
      console.error("❌ Error deleting address:", error);
    }
  };

  const resetForm = () => {
    setNewAddress({
      flat: "",
      street: "",
      pincode: "",
      fullName: "",
      contact: "",
      email: "",
      addressType: "Home",
      defaultAddress: false,
    });
  };

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-screen py-8">
      <div className="w-full max-w-3xl px-6 sm:px-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">My Addresses</h1>
        
        {/* Display Saved Addresses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {addresses.length > 0 ? (
            addresses.map((address) => (
              <div key={address._id} className="border p-4 rounded-lg shadow bg-white">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="font-bold text-[#003334]">{address.fullName}</h2>
                  {address.defaultAddress && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Default</span>
                  )}
                </div>
                <p className="text-gray-600 mb-1">{address.flat}, {address.street}</p>
                <p className="text-gray-600 mb-1">Pincode: {address.pincode}</p>
                <p className="text-gray-600 mb-3">Contact: {address.contact}</p>
                <p className="text-sm text-gray-500 mb-3">Type: {address.addressType}</p>
                <div className="flex gap-4 mt-2">
                  <button 
                    className="text-blue-500 hover:text-blue-700" 
                    onClick={() => handleEdit(address)}
                  >
                    Edit
                  </button>
                  <button 
                    className="text-red-500 hover:text-red-700" 
                    onClick={() => handleDelete(address._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center p-8 bg-gray-50 rounded-lg border border-dashed">
              <p className="text-gray-500">No addresses saved yet.</p>
            </div>
          )}
        </div>
        
        {/* Add New Address Button */}
        <div className="flex justify-center mt-4 mb-8">
          <button 
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
            className="bg-[#003334] text-white px-6 py-3 rounded-md shadow-md hover:bg-[#24423A] flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New Address
          </button>
        </div>
      </div>

      {/* Address Form Modal */}
      {showModal && (
        <Modal isOpen onChange={() => setShowModal(false)}>
          <div className="p-6 max-w-3xl w-full bg-white rounded-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {newAddress._id ? "Update Address" : "Add New Address"}
            </h2>

            <form onSubmit={handleSave}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Flat No/House No/Building No *</label>
                  <input type="text" name="flat" value={newAddress.flat} onChange={handleInputChange} className="block w-full px-4 py-2 border rounded-md focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Building Name/Street/Society *</label>
                  <input type="text" name="street" value={newAddress.street} onChange={handleInputChange} className="block w-full px-4 py-2 border rounded-md focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pincode *</label>
                  <input type="text" name="pincode" value={newAddress.pincode} onChange={handleInputChange} className="block w-full px-4 py-2 border rounded-md focus:ring-blue-500" required />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Save as</label>
                <div className="flex gap-4">
                  {["Home", "Work", "Other"].map((type) => (
                    <button 
                      key={type} 
                      type="button" 
                      onClick={() => setNewAddress({ ...newAddress, addressType: type })} 
                      className={`px-4 py-2 rounded-md ${newAddress.addressType === type ? "bg-[#003334] text-white" : "bg-gray-200 text-gray-700"}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input type="text" name="fullName" value={newAddress.fullName} onChange={handleInputChange} className="block w-full px-4 py-2 border rounded-md focus:ring-blue-500" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contact *</label>
                  <input type="text" name="contact" value={newAddress.contact} onChange={handleInputChange} className="block w-full px-4 py-2 border rounded-md focus:ring-blue-500" required />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Email (Optional)</label>
                <input type="email" name="email" value={newAddress.email || ''} onChange={handleInputChange} className="block w-full px-4 py-2 border rounded-md focus:ring-blue-500" />
                <div className="mt-4 flex items-center">
                  <input type="checkbox" name="defaultAddress" checked={newAddress.defaultAddress} onChange={handleInputChange} className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                  <label className="ml-2 text-sm text-gray-700">Make this your default address</label>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-4">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)} 
                  className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="bg-[#003334] text-white px-6 py-2 rounded-md shadow-md hover:bg-[#24423A]"
                >
                  {newAddress._id ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AddAddressPage;