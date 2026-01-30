"use client";
import axios from "axios";
import { useSelector } from 'react-redux';
import { execFile } from "child_process";
import React, { useState } from "react";
import { set } from "react-hook-form";
import * as XLSX from 'xlsx';
import { useParams } from "next/navigation";
const DateRangePicker: React.FC = () => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
const[startymdString,setStartYMDString]=useState<string>('');
const[endymdString,setEndYMDString]=useState<string>('');
const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(false);

const { user } = useSelector((state: any) => state.auth);
const handleStartDateChange = (date: Date | null) => {
    setStartDate(date);
    const year = date?.getFullYear();
    const month = date ? String(date.getMonth() + 1).padStart(2, '0') : ''; // Add null check
    const day = date ? String(date.getDate()).padStart(2, '0') : ''; // Add null check
    const ymdString = `${year}-${month}-${day}`;
    console.log(ymdString);
    setStartYMDString(ymdString);
};

const handleEndDateChange = (date: Date | null) => {
    setEndDate(date);
    const year = date?.getFullYear();
    const month = date ? String(date.getMonth() + 1).padStart(2, '0') : ''; // Add null check
    const day = date ? String(date.getDate()).padStart(2, '0') : ''; // Add null check
    const ymdString = `${year}-${month}-${day}`;
    console.log(ymdString);
    setEndYMDString(ymdString);
};

const handlesubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevent the default form submission behavior
    try {
        setLoading(true);
        const response = await fetch(`/api/datesales?startDate=${startymdString}&endDate=${endymdString}`);
        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }
        
        const data = await response.json();
        console.log(data);
        const modifiedData = data.map((sales: { deliveryAddress: { Name: any; }; }) => {
        
          return {
          
              ...sales,
              CustomerName: sales.deliveryAddress ? sales.deliveryAddress.Name : '',
          };
      });
        console.log(modifiedData);
        const worksheet = XLSX.utils.json_to_sheet(modifiedData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
        //let buffer = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });
        //XLSX.write(workbook, { bookType: "xlsx", type: "binary" });
        XLSX.writeFile(workbook, "SalesSheet.xlsx");
        setLoading(false);
        // Clear the fields after successful submission
        setStartDate(null);
        setEndDate(null);
    } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
    }
}



  return (
    <div className="text-center">
    <h2 className="font-bold text-xl mb-5">Download Sales Details</h2>
    <form className="flex flex-col items-center px-5 text-primary gap-5 font-bold text-[16px]" onSubmit={handlesubmit}>
      <div className="flex items-center">
   
        <label htmlFor="start-date">Start Date:</label>
        <input
          type="date"
          id="start-date"
          value={startDate ? startDate.toISOString().split("T")[0] : ""}
          onChange={(e) => handleStartDateChange(new Date(e.target.value))}
        />
      </div>
      <div>
        <label htmlFor="end-date">End Date:</label>
        <input
          type="date"
          id="end-date"
          value={endDate ? endDate.toISOString().split("T")[0] : ""}
          onChange={(e) => handleEndDateChange(new Date(e.target.value))}
        />
      </div>
      <button type='submit' className='bg-primary text-white rounded-lg py-1 px-3 my-2 text-center'>Submit</button>
    </form>
    </div>
  );
};

export default DateRangePicker;
