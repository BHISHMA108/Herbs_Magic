

"use client"
import React, { useEffect, useState } from 'react';
import axios from 'axios'; 
import { statementType } from '@/types/types';

const Tickertape = () => {
    const [statements, setStatements] = useState<statementType[]>([]);

    useEffect(() => {
        
        const fetchStatements = async () => {
            try {
                const response = await axios.get('/api/getAllStatements');
                setStatements(response.data.statements);
            } catch (error) {
                console.error('Error fetching statements:', error);
            }
        };

        fetchStatements();
    }, []);

    return (
      <div>
        <div className="relative flex overflow-x-hidden mt-[5px] bg-[#D8EFE5]">
          <div className="py-[7px] animate-marquee max-w-none whitespace-nowrap flex items-center text-[#000000] text-[16px] font-light">
            {statements.map((statement, index) => (
              <span key={index} className="mx-4 capitalize">
                &#8226; {statement.name}&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>
    );
};

export default Tickertape;



















// import React from 'react'

// const Tickertape = () => {
//     return (
//         <div>
//             <div className="relative flex overflow-x-hidden mt-[18px] bg-[#24423A]">
//                 <div className="py-[7px] animate-marquee max-w-none whitespace-nowrap flex items-center text-[#F9FFF0] text-[16px] font-medium">
//                     <span className="mx-4 capitalize">&#8226; No Sulphates &nbsp; &#8226; No Parabens &nbsp; &#8226; No Silicons &nbsp; &#8226; No Harsh Chemicals&nbsp; &#8226; Not Tested on Animals &nbsp; &#8226; Completely Ayurvedic &nbsp; </span>

//                 </div>
//                 <div className="py-[7px] animate-marquee max-w-none whitespace-nowrap flex items-center text-[#F9FFF0] text-[16px] font-medium">
//                     <span className="mx-4 capitalize">&#8226; No Sulphates &nbsp; &#8226; No Parabens &nbsp; &#8226; No Silicons &nbsp; &#8226; No Harsh Chemicals&nbsp; &#8226; Not Tested on Animals &nbsp; &#8226; Completely Ayurvedic &nbsp;</span>

//                 </div>

//             </div>
//         </div>
//     )
// }

// export default Tickertape