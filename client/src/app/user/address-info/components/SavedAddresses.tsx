"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";

interface Address {
  flat: string;
  street: string;
  pincode: string;
  fullName: string;
  contact: string;
}

const AddressPage = () => {
  const [addresses, setAddresses] = useState<Address[]>([]); // Explicitly define the type
  const [newAddress, setNewAddress] = useState<Address>({
    flat: "",
    street: "",
    pincode: "",
    fullName: "",
    contact: "",
  });

  const fetchAddresses = async () => {
    try {
      const response = await axios.get("/api/addresses"); // API to fetch addresses
      setAddresses(response.data); // Update the addresses state with fetched data
    } catch (error) {
      console.error("Error fetching addresses:", error);
    }
  };

  useEffect(() => {
    fetchAddresses(); // Fetch addresses when the component loads
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("/api/addresses", newAddress); // API to save the address
      fetchAddresses(); // Refresh the address list
      setNewAddress({
        flat: "",
        street: "",
        pincode: "",
        fullName: "",
        contact: "",
      }); // Reset the form
    } catch (error) {
      console.error("Error saving address:", error);
    }
  };

  return (
    <div className="container mx-auto ml-[-10px] p-4">
      <h3 className="text-[18.5px] font-light text-[#5B5D65] font-Lato mb-4">My Address</h3>

      {/* Add New Address Form */}
      <form onSubmit={handleSave} className="mb-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Flat/House No."
            value={newAddress.flat}
            onChange={(e) => setNewAddress({ ...newAddress, flat: e.target.value })}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Street/Society"
            value={newAddress.street}
            onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Pincode"
            value={newAddress.pincode}
            onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Full Name"
            value={newAddress.fullName}
            onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Contact"
            value={newAddress.contact}
            onChange={(e) => setNewAddress({ ...newAddress, contact: e.target.value })}
            className="border p-2 rounded"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-[#24423A] text-white py-2 px-4 rounded hover:bg-green-800"
        >
          Save
        </button>
      </form>

      {/* Display Saved Addresses */}
      <div className="grid grid-cols-2 gap-4">
        {addresses.map((address, index) => (
          <div
            key={index}
            className="border p-4 rounded shadow flex flex-col justify-between"
          >
            <h2 className="font-bold text-[#24423A]">{address.fullName}</h2>
            <p>
              {address.flat}, {address.street}
            </p>
            <p>Pincode: {address.pincode}</p>
            <p>Contact: {address.contact}</p>
            <div className="flex justify-between mt-4">
              <button className="text-blue-500">Edit</button>
              <button className="text-red-500">Remove</button>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Address Button */}
      <button
        onClick={() => console.log("Add Address Modal")}
        className="text-red-500 mt-4"
      >
        + Add New Address
      </button>
    </div>
  );
};

export default AddressPage;
