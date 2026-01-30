"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';

interface LogEntry {
  Date: string;
  Time: string;
  "Product Id": string;
  productName: string;
  UserName: string;
  Email: string;
}

interface ProductCount {
  productId: string;
  productName: string;
  count: number;
}

const countProducts = (data: LogEntry[]): ProductCount[] => {
  const productMap: Record<string, ProductCount> = {};

  data.forEach((entry) => {
    const productId = entry["Product Id"];
    if (!productMap[productId]) {
      productMap[productId] = {
        productId: productId,
        productName: entry.productName,
        count: 0,
      };
    }
    productMap[productId].count += 1;
  });

  return Object.values(productMap);
};

const convertStringToDate = (dateStr: string): Date => {
  const parts = dateStr.split('-');
  const rearrangedDateStr = `${parts[1]}-${parts[0]}-${parts[2]}`;
  return new Date(rearrangedDateStr);
};

const filterByDateRange = (data: LogEntry[], start: string, end: string): LogEntry[] => {
  const startDate = new Date(start);
  const endDate = new Date(end);

  return data.filter((entry) => {
    const entryDate = convertStringToDate(entry.Date);
    return entryDate >= startDate && entryDate <= endDate;
  });
};

interface LogComponentProps {
  apiUrl: string;
  title: string;
}

const LogComponent: React.FC<LogComponentProps> = ({ apiUrl, title }) => {
  const [productCounts, setProductCounts] = useState<ProductCount[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [data, setData] = useState<LogEntry[]>([]);
  const [formFilled, setFormFilled] = useState<boolean>(false);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await axios.get(apiUrl);
        const data = response.data.data;
        setData(data);

        const counts = countProducts(data);
        const sortedCounts = counts.sort((a, b) => b.count - a.count);
        setProductCounts(sortedCounts);
        setLoading(false);
      } catch (err) {
        const errorMessage = (err as Error).message;
        setError(errorMessage);
        setLoading(false);
      }
    };

    fetchLogs();
  }, [apiUrl]);

  const handleFetchClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (startDate && endDate) {
      setLoading(true);
      setError(null);
      const filteredData = filterByDateRange(data, startDate, endDate);
      const counts = countProducts(filteredData);
      const sortedCounts = counts.sort((a, b) => b.count - a.count);
      setProductCounts(sortedCounts);
      setLoading(false);
    } else {
      setError('Please select both start and end dates');
    }
    setFormFilled(true);
  };

  const handleClear = () => {
    setFormFilled(false);
    setStartDate("");
    setEndDate("");
    setProductCounts(countProducts(data));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{title}</h1>
      <div className="mb-4">
        <label className="block mb-2">
          Start Date:
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="ml-2 p-2 border rounded" />
        </label>
        <label className="block mb-2">
          End Date:
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="ml-2 p-2 border rounded" />
        </label>
        <form onSubmit={handleFetchClick} className="flex space-x-4">
          {!formFilled && (
            <button type="submit" className="px-4 py-2 bg-blue-500 bg-gray-500 text-white rounded">Fetch</button>
          )}
          {formFilled && (
            <button type="button" onClick={handleClear} className="px-4 py-2 bg-gray-500 text-white rounded">Clear</button>
          )}
        </form>
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div>Error: {error}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse block md:table">
            <thead className="block md:table-header-group">
              <tr className="border md:border-none block md:table-row">
                <th className="bg-gray-200 p-2 text-left md:border md:border-gray-300 block md:table-cell">Product ID</th>
                <th className="bg-gray-200 p-2 text-left md:border md:border-gray-300 block md:table-cell">Product Name</th>
                <th className="bg-gray-200 p-2 text-left md:border md:border-gray-300 block md:table-cell">Count</th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {productCounts.map((product) => (
                <tr key={product.productId} className="bg-white border md:border-none block md:table-row">
                  <td className="p-2 md:border md:border-gray-300 text-left block md:table-cell">{product.productId}</td>
                  <td className="p-2 md:border md:border-gray-300 text-left block md:table-cell">{product.productName}</td>
                  <td className="p-2 md:border md:border-gray-300 text-left block md:table-cell">{product.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LogComponent;
