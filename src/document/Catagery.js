import React from "react";
export function Catagery({ finalcat ,setCatname }) {
  let cat = finalcat.map((v, i) => {
    return (
      <li onClick={()=>setCatname(v.name)}
        key={i}
        className="bg-[#ccc] p-[7px] cursor-pointer text-[15px] mb-2 font-semibold"
      >
        {v.name}
      </li>
    );
  });

  return (
    <div>
      <h1 className="text-[20px] font-semibold p-2">Category</h1>
      <ul>{cat}</ul>
    </div>
  );
}
