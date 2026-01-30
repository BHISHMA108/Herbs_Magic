'use client'
import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import { useQuery } from "react-query";
import Graph from "./components/Graph";
import axios from "axios";
import { useRouter } from 'next/navigation'
interface blogVisit {
    Date: string;
    Time: string;
    BlogID: string;
    VisitDetails: string;
}
const Page = () => {
  const router = useRouter()
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstance = useRef<Chart | null>(null);
  let dates: Date[] = [];

  for (let i = 0; i < 10; i++) {
    let randomDate = new Date(+(new Date()) - Math.floor(Math.random()*10000000000));
    dates.push(randomDate);
  }

  let counts: number[] = [];

for (let i = 0; i < 10; i++) {
  let randomNumber = Math.floor(Math.random() * 100);
  counts.push(randomNumber);
}
const {
  data: blogVisits,
  isLoading,
  isFetching,
  refetch
} = useQuery<blogVisit[], Error>(
  ["blogVisits"],
  async () => {
    const res = await fetch('/api/blogvisits');
    const data = await res.json();
    return data.blogVisits;
  },
);
  const {
    data: recentBlog,
  } = useQuery<any, Error>(
    ["recentBlog"],
    async () => {
      const res = await fetch('/api/blogs/getRecent');
      const data = await res.json();
    data.map((blog: any) => blog.BlogID)
    
      return data[0]._id;
    },
  );
  const dateCountMap: { [date: string]: number } = {};

  if (blogVisits) {
    (blogVisits as unknown as blogVisit[]).forEach((visit: blogVisit) => {
      const date = visit.Date;
      if (dateCountMap[date]) {
        dateCountMap[date]++;
      } else {
        dateCountMap[date] = 1;
      }
    });
  }
// Convert the dateCountMap object into arrays
const date = Object.keys(dateCountMap);
const count = Object.values(dateCountMap);

    console.log(date)
    console.log(count)
  const recent=recentBlog

  console.log(recent)
  useEffect(() => {
    if (chartRef.current && blogVisits ) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      chartInstance.current = new Chart(chartRef.current, {
        type: 'line',
        data: {
          labels: date.map((blog: any) => blog), // Assuming Date is a property in your blog visit data
          datasets: [{
            data: count.map((blog: any) => blog), // Assuming VisitDetails is a property in your blog visit data
            label: "Blog Visits",
            borderColor: "#3e95cd",
            backgroundColor: "#7bb6dd",
            fill: false,
          }]
        },
      });
    }

    
  }, [chartRef, blogVisits]);

  function filterByBlogID(data: { blogVisits: blogVisit[] }, blogID: string): blogVisit[] {
    return data.blogVisits.filter((visit) => visit.BlogID === blogID);
}

let filterByBlogIDData;
if (blogVisits) {
  filterByBlogIDData = filterByBlogID({ blogVisits }, recent);
}
console.log(filterByBlogIDData)
  return (
    <div className="w-full">
<button
    className='text-white mx-8 px-2 bg-gray-600 rounded-md py-2'
    onClick={() => {
        router.push('/admin/blogs')
    }}>
    Views and Comments count
</button>
      <h1 className="text-2xl font-bold text-center mb-4">Recent Blog Visits</h1>
      {filterByBlogIDData && <Graph blogVisits={filterByBlogIDData}/>}
      <h1 className="text-2xl mt-14 font-bold text-center mb-4">OverALL Blog Visits</h1>
      {blogVisits && <Graph blogVisits={blogVisits}/>}
     
    </div>
  );
}

export default Page;
