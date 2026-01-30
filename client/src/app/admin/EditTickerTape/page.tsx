// // // "use client";
// // // import React, { useState, useEffect } from "react";
// // // import axios from "axios";
// // // import toast from "react-hot-toast";
// // // const EditTickerTape = () => {
// // //   // const [newStatement, setNewStatement] = useState("");
// // //   const [statements, setStatements] = useState<string[]>([]);

// // //   useEffect(() => {
// // //     fetchStatements();
// // //   }, []);

// // //   const fetchStatements = async () => {
// // //     try {
// // //       const response = await axios.get("/api/statements");
// // //       setStatements(response.data.statements);
// // //     } catch (error) {
// // //       console.error("Error fetching statements:", error);
// // //     }
// // //   };

// // //   const handleSubmit = async (event:any) => {
// // //     event.preventDefault();
// // //     console.log(statements)
// // //     try {
// // //       const response = await axios.post("/api/addTickerData", statements);
// // //       if(response.status == 200){
// // //         toast.success("Statements Added Successfully!");
// // //         setStatements([]);
// // //       } else {
// // //         toast.error("Internal Error!");
// // //       }
// // //       // setNewStatement("");

// // //       // fetchStatements();
// // //     } catch (error) {
// // //       console.error("Error adding statement:", error);
// // //     }
// // //   };

// // //   // const handleChange = (event:any) => {
// // //   //   setNewStatement(event.target.value);
// // //   // };

// // //   const handleAddStatement = () => {
// // //     setStatements([...statements, ""]);
// // //   };

// // //   const handleStatementChange = (index:number, event:any) => {
// // //     const updatedStatements = [...statements];
// // //     updatedStatements[index] = event.target.value;
// // //     setStatements(updatedStatements);
// // //   };

// // //   return (
// // //     <div className="flex justify-center items-center mt-5">
// // //       <div className="w-[50%] flex justify-center">
// // //         <div className="w-full">
// // //           <form onSubmit={handleSubmit} className="mb-4">
// // //             <div className="text-center">
// // //               <h1 className="text-primary text-[20px] md:text-[30px] font-[700] mb-5">
// // //                 Add Statements
// // //               </h1>
// // //             </div>

// // //             <div className="items-center justify-center mt-5">
// // //               {statements.map((statement, index) => (
// // //                 <>
// // //                 <div key={index} className="mb-3">
// // //                   <label
// // //                     // htmlFor={statement-${index}}
// // //                     className="block mb-2 bold"
// // //                   >
// // //                     Statement {index + 1}
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     id={`statement-${index}`}
// // //                     name={`statement-${index}`}
// // //                     value={statement}
// // //                     onChange={(event) => handleStatementChange(index, event)}
// // //                     className="border rounded py-2 px-3 w-full center"
// // //                   />
// // //                 </div>
// // //                 </>
// // //               ))}
// // //             </div>

// // //             <div className="text-center mt-5">
// // //               <button
// // //                 type="button"
// // //                 onClick={handleAddStatement}
// // //                 className="bg-primary text-white px-3 py-1 rounded-[10px]"
// // //               >
// // //                 Add Statement
// // //               </button>
// // //             </div>

// // //             <div className="text-center mt-5">
// // //               <button
// // //                 type="submit"
// // //                 className="bg-primary text-white px-3 py-1 rounded-[10px]"
// // //               >
// // //                 Submit Statements
// // //               </button>
// // //             </div>
// // //           </form>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default EditTickerTape;




// // // "use client";
// // // import React, { useState, useEffect } from "react";
// // // import axios from "axios";
// // // import toast from "react-hot-toast";
// // // import Tickertape from "@/app/(site)/components/Tickertape";

// // // const EditTickerTape = () => {
// // //   const [statements, setStatements] = useState<string[]>([]);
// // //   const [allStatements, setAllStatements] = useState<string[]>([]);
// // //   const [showAll, setShowAll] = useState(false);

// // //   useEffect(() => {
// // //     fetchStatements();
// // //   }, []);

// // //   const fetchStatements = async () => {
// // //     try {
// // //       const response = await axios.get("/api/statements");
// // //       setStatements(response.data.statements);
// // //     } catch (error) {
// // //       console.error("Error fetching statements:", error);
// // //     }
// // //   };

// // //   const fetchAllStatements = async () => {
// // //     try {
// // //       const response = await axios.get("/api/getAllStatements");
// // //       setAllStatements(response.data.statements);
// // //       setShowAll(true);
// // //     } catch (error) {
// // //       console.error("Error fetching statements:", error);
// // //     }
// // //   };

// // //   const handleSubmit = async (event: any) => {
// // //     event.preventDefault();
// // //     console.log(statements);
// // //     try {
// // //       const response = await axios.post("/api/addTickerData", statements);
// // //       if (response.status == 200) {
// // //         toast.success("Statements Added Successfully!");
// // //         setStatements([]);
// // //       } else {
// // //         toast.error("Internal Error!");
// // //       }
// // //     } catch (error) {
// // //       console.error("Error adding statement:", error);
// // //     }
// // //   };

// // //   const handleAddStatement = () => {
// // //     setStatements([...statements, ""]);
// // //   };

// // //   const handleStatementChange = (index: number, event: any) => {
// // //     const updatedStatements = [...statements];
// // //     updatedStatements[index] = event.target.value;
// // //     setStatements(updatedStatements);
// // //   };

// // //   return (
// // //     <div className="flex justify-center items-center mt-5">
// // //       <div className="w-[50%] flex justify-center">
// // //         <div className="w-full">
// // //           <form onSubmit={handleSubmit} className="mb-4">
// // //             <div className="text-center">
// // //               <h1 className="text-primary text-[20px] md:text-[30px] font-[700] mb-5">
// // //                 Add Statements
// // //               </h1>
// // //             </div>

// // //             <div className="items-center justify-center mt-5">
// // //               {statements.map((statement, index) => (
// // //                 <div key={index} className="mb-3">
// // //                   <label className="block mb-2 bold">
// // //                     Statement {index + 1}
// // //                   </label>
// // //                   <input
// // //                     type="text"
// // //                     id={`statement-${index}`}
// // //                     name={`statement-${index}`}
// // //                     value={statement}
// // //                     onChange={(event) => handleStatementChange(index, event)}
// // //                     className="border rounded py-2 px-3 w-full center"
// // //                   />
// // //                 </div>
// // //               ))}
// // //             </div>

// // //             <div className="text-center mt-5">
// // //               <button
// // //                 type="button"
// // //                 onClick={handleAddStatement}
// // //                 className="bg-primary text-white px-3 py-1 rounded-[10px]"
// // //               >
// // //                 Add Statement
// // //               </button>
// // //             </div>

// // //             <div className="text-center mt-5">
// // //               <button
// // //                 type="submit"
// // //                 className="bg-primary text-white px-3 py-1 rounded-[10px]"
// // //               >
// // //                 Submit Statements
// // //               </button>
// // //             </div>

// // //             <div className="text-center mt-5">
// // //               <button
// // //                 type="button"
// // //                 onClick={fetchAllStatements}
// // //                 className="bg-primary text-white px-3 py-1 rounded-[10px]"
// // //               >
// // //                 Show All Statements
// // //               </button>
// // //             </div>
// // //           </form>

// // //           {showAll && (
// // //             <div className="mt-5">
// // //               <h2 className="text-center text-[20px] md:text-[30px] font-[700] mb-5">
// // //                 All Statements
// // //               </h2>
// // //               <ul>
// // //                 {allStatements.map((statement, index) => (
// // //                   <li key={index} className="mb-2">
// // //                     {statement.name}
// // //                   </li>
// // //                 ))}
// // //               </ul>
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default EditTickerTape;



// "use client";
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import Tickertape from "@/app/(site)/components/Tickertape";

// const EditTickerTape = () => {
//   const [statements, setStatements] = useState<string[]>([]);
//   const [allStatements, setAllStatements] = useState<string[]>([]);
//   const [showAll, setShowAll] = useState(false);

//   useEffect(() => {
//     fetchStatements();
//   }, []);

//   const fetchStatements = async () => {
//     try {
//       const response = await axios.get("/api/statements");
//       setStatements(response.data.statements);
//     } catch (error) {
//       console.error("Error fetching statements:", error);
//     }
//   };

//   const fetchAllStatements = async () => {
//     try {
//       const response = await axios.get("/api/getAllStatements");
//       setAllStatements(response.data.statements);
//       setShowAll(true);
//     } catch (error) {
//       console.error("Error fetching statements:", error);
//     }
//   };

//   const handleSubmit = async (event: any) => {
//     event.preventDefault();
//     console.log(statements);
//     try {
//       const response = await axios.post("/api/addTickerData", statements);
//       if (response.status == 200) {
//         toast.success("Statements Added Successfully!");
//         setStatements([]);
//       } else {
//         toast.error("Internal Error!");
//       }
//     } catch (error) {
//       console.error("Error adding statement:", error);
//     }
//   };

//   const handleAddStatement = () => {
//     setStatements([...statements, ""]);
//   };

//   const handleStatementChange = (index: number, event: any) => {
//     const updatedStatements = [...statements];
//     updatedStatements[index] = event.target.value;
//     setStatements(updatedStatements);
//   };

//   return (
//     <div className="flex justify-center items-center mt-5">
//       <div className="w-[50%] flex justify-center">
//         <div className="w-full">
//           <form onSubmit={handleSubmit} className="mb-4">
//             <div className="text-center">
//               <h1 className="text-primary text-[20px] md:text-[30px] font-[700] mb-5">
//                 Add Statements
//               </h1>
//             </div>

//             <div className="items-center justify-center mt-5">
//               {statements.map((statement, index) => (
//                 <div key={index} className="mb-3">
//                   <label className="block mb-2 bold">
//                     Statement {index + 1}
//                   </label>
//                   <input
//                     type="text"
//                     id={`statement-${index}`}
//                     name={`statement-${index}`}
//                     value={statement}
//                     onChange={(event) => handleStatementChange(index, event)}
//                     className="border rounded py-2 px-3 w-full center"
//                   />
//                 </div>
//               ))}
//             </div>

//             <div className="text-center mt-5">
//               <button
//                 type="button"
//                 onClick={handleAddStatement}
//                 className="bg-primary text-white px-3 py-1 rounded-[10px]"
//               >
//                 Add Statement
//               </button>
//             </div>

//             <div className="text-center mt-5">
//               <button
//                 type="submit"
//                 className="bg-primary text-white px-3 py-1 rounded-[10px]"
//               >
//                 Submit Statements
//               </button>
//             </div>

//             <div className="text-center mt-5">
//               <button
//                 type="button"
//                 onClick={fetchAllStatements}
//                 className="bg-primary text-white px-3 py-1 rounded-[10px]"
//               >
//                 Show All Statements
//               </button>
//             </div>
//           </form>

//           {showAll && (
//             <div className="mt-5">
//               <h2 className="text-center text-[20px] md:text-[30px] font-[700] mb-5">
//                 All Statements
//               </h2>
//               <div className="grid grid-cols-1 gap-4">
//                 {allStatements.map((statement, index) => (
//                   <div key={index} className="border p-2 rounded bg-gray-100">
//                     {statement.name}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EditTickerTape;

"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Tickertape from "@/app/(site)/components/Tickertape";

const EditTickerTape = () => {
  const [statements, setStatements] = useState<string[]>([]);
  const [allStatements, setAllStatements] = useState<string[]>([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchStatements();
  }, []);

  const fetchStatements = async () => {
    try {
      const response = await axios.get("/api/statements");
      setStatements(response.data.statements);
    } catch (error) {
      console.error("Error fetching statements:", error);
    }
  };

  const fetchAllStatements = async () => {
    try {
      const response = await axios.get("/api/getAllStatements");
      setAllStatements(response.data.statements);
      setShowAll(true);
    } catch (error) {
      console.error("Error fetching statements:", error);
    }
  };

  const handleSubmit = async (event: any) => {
    event.preventDefault();
    console.log(statements);
    try {
      const response = await axios.post("/api/addTickerData", statements);
      if (response.status == 200) {
        toast.success("Statements Added Successfully!");
        setStatements([]);
      } else {
        toast.error("Internal Error!");
      }
    } catch (error) {
      console.error("Error adding statement:", error);
    }
  };

  const handleAddStatement = () => {
    setStatements([...statements, ""]);
  };

  const handleStatementChange = (index: number, event: any) => {
    const updatedStatements = [...statements];
    updatedStatements[index] = event.target.value;
    setStatements(updatedStatements);
  };

  const handleRemoveStatement = (index: number) => {
    const updatedStatements = statements.filter((_, i) => i !== index);
    setStatements(updatedStatements);
  };

  return (
    <div className="flex justify-center items-center mt-5">
      <div className="w-[50%] flex justify-center">
        <div className="w-full">
          <form onSubmit={handleSubmit} className="mb-4">
            <div className="text-center">
              <h1 className="text-primary text-[20px] md:text-[30px] font-[700] mb-5">
                Add Statements
              </h1>
            </div>

            <div className="items-center justify-center mt-5">
              {statements.map((statement, index) => (
                <div key={index} className="mb-3">
                  <label className="block mb-2 bold">
                    Statement {index + 1}
                  </label>
                  <div className="flex">
                    <input
                      type="text"
                      id={`statement-${index}`}
                      name={`statement-${index}`}
                      value={statement}
                      onChange={(event) => handleStatementChange(index, event)}
                      className="border rounded py-2 px-3 w-full"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveStatement(index)}
                      className="bg-primary text-white px-3 py-1 rounded-[10px]"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-5">
              <button
                type="button"
                onClick={handleAddStatement}
                className="bg-primary text-white px-3 py-1 rounded-[10px]"
              >
                Add Statement
              </button>
            </div>

            <div className="text-center mt-5">
              <button
                type="submit"
                className="bg-primary text-white px-3 py-1 rounded-[10px]"
              >
                Submit Statements
              </button>
            </div>

            <div className="text-center mt-5">
              <button
                type="button"
                onClick={fetchAllStatements}
                className="bg-primary text-white px-3 py-1 rounded-[10px]"
              >
                Show All Statements
              </button>
            </div>
          </form>

          {showAll && (
            <div className="mt-5">
              <h2 className="text-center text-[20px] md:text-[30px] font-[700] mb-5">
                All Statements
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {allStatements.map((statement, index) => (
                  <div key={index} className="border p-2 rounded bg-gray-100">
                    {statement}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EditTickerTape;
