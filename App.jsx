import axios from "axios";
import React, { useEffect, useState } from "react";

function App() {

  const [data, setdata] = useState([]);

  useEffect(() => {
    axios.get("https://dev.to/api/articles")
      .then(res => setdata(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <>
      <h1 className="title">Latest News</h1>

      <div className="container">

        {data.map((value, index) => {
          return (
            <div className="card" key={index}>

              <img src={value.social_image} alt="" />

              <div className="card-content">
                <h4>{value.title}</h4>

                <a href={value.url} target="_blank" rel="noreferrer">
                  Read More
                </a>
              </div>

            </div>
          )
        })}

      </div>
    </>
  );
}

export default App;
