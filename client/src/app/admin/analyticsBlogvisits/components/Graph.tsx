'use client'
import { blogVisit } from "@/types/types";
import { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";
import { useQuery } from "react-query";
import { format } from "path";

interface GraphProps {
  blogVisits: blogVisit[];
}

const Graph: React.FC<GraphProps> = ({ blogVisits }) => {
  const [displayMode, setDisplayMode] = useState<string>("date");
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstance = useRef<Chart | null>(null);
  let dataMap: { [key: string]: number } = {};
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const formatDate = (dateString: string) => {
    const [dd, mm, yy] = dateString.split('/');
    return `${mm}/${dd}/${yy}`;
};
const [formFilled, setFormFilled] = useState<boolean>(false);
  const filterByDateRange = (data: blogVisit[], start: string, end: string): blogVisit[] => {
    return data.filter((visit) => {
      
        let visitDate = formatDate(visit.Date);
      
        const startDateObj = new Date(start);
        const endDateObj = new Date(end);
        console.log(visit.Date,new Date(visitDate), startDateObj, endDateObj);
        return new Date(visitDate) >= startDateObj && new Date(visitDate) <= endDateObj;
    });
};
const [filterByBlogIDData, setFilterByBlogIDData] = useState(blogVisits)
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  // Perform filtering when the form is submitted
  
  if (startDate && endDate && blogVisits) {
      const filteredData = filterByDateRange(blogVisits, startDate, endDate);
      // Pass filtered data to the Graph component
      // Implement this part based on how you want to display the filtered data
      console.log(blogVisits)
      setFilterByBlogIDData(filteredData)
  }
  setFormFilled(true);
  console.log(filterByBlogIDData);
};


const handleClear = () => {
  setFormFilled(false); // Set formFilled to false when the form is cleared
  setStartDate("");
  setEndDate("");
  setFilterByBlogIDData([]); // Clear the filtered data
  setFilterByBlogIDData(blogVisits); // Reset the filtered data to the original data
  
};

  useEffect(() => {
    if (filterByBlogIDData) {
      filterByBlogIDData.forEach((visit: blogVisit) => {
        let key = "";
        if (displayMode === "date") {
          key = visit.Date;
        } else if (displayMode === "month") {
          const dateParts = visit.Date.split("/");
          key = `${dateParts[1]}/${dateParts[2]}`;
        } else if (displayMode === "year") {
          const dateParts = visit.Date.split("/");
          key = dateParts[2];
        }

        dataMap[key] = (dataMap[key] || 0) + 1;
      });

      const labels = Object.keys(dataMap);
      const counts = Object.values(dataMap);

      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      if (chartRef.current) {
        chartInstance.current = new Chart(chartRef.current, {
          type: "line",
          data: {
            labels: labels,
            datasets: [
              {
                data: counts,
                label: "Blog Visits",
                borderColor: "#3e95cd",
                backgroundColor: "#7bb6dd",
                fill: false,
              },
            ],
          },
        });
      }
    }
  }, [blogVisits, displayMode]);

  const handleModeChange = (mode: string) => {
    setDisplayMode(mode);
  };

  return (
    <div className="w-full">
      <div className="flex justify-center mt-4">
        <button
          className={`mr-2 ${
            displayMode === "date" ? "bg-black text-white" : "bg-gray-300"
          } px-3 py-1 rounded-md`}
          onClick={() => handleModeChange("date")}
        >
          Date
        </button>
        <button
          className={`mr-2 ${
            displayMode === "month" ? "bg-black text-white" : "bg-gray-300"
          } px-3 py-1 rounded-md`}
          onClick={() => handleModeChange("month")}
        >
          Month
        </button>
        <button
          className={`mr-2 ${
            displayMode === "year" ? "bg-black text-white" : "bg-gray-300"
          } px-3 py-1 rounded-md`}
          onClick={() => handleModeChange("year")}
        >
          Year
        </button>
        <form onSubmit={handleSubmit}>
                <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                />
                <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                />

{formFilled &&(
                    <button type="button" onClick={handleClear}>Clear</button>
                ) }
                {!formFilled &&(
                 <button type="submit">Filter</button>
                ) }

         
            </form>

      </div>
      <div className="mx-auto w-full max-w-screen-md">
        <canvas id="blogVisitsChart" ref={chartRef}></canvas>
      </div>
    </div>
  );
};

export default Graph;
