import React, { useEffect, useState } from "react";
import { getPost } from "./APIFetch";

const APIComponent = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getPost().then((post) => setData(post));
  }, []);

  return (
    <div>
      {data ? (
        data.map((a) => (
          <div className="main-d" key={a.id}>
            <h3>Student Name : {a.name}</h3>
            <p>Email : {a.email}</p>
            <p>comment : {a.body}</p>
          </div>
        ))
      ) : (
        <p>Loading...</p>
      )}
      ;
    </div>
  );
};

export default APIComponent;
