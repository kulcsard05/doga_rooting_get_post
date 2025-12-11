import React from "react";
import { NavLink } from "react-router-dom";
import { useState } from "react";

const Kiiratas = ({ elem }) => {
    return (
        <ul>
            {elem.map((item) => (
                <li key={item.id}>
                    <b>ID:</b> {item.id} <br/>
                    <b>Név:</b> {item.name}
                </li>
            ))}
        </ul>
    );
};
function Lekerdezes() 
{
      const [adat, setAdat] = useState([]);
      const [inputId, setInputId] = useState("");
  
      const fetchOsszes = () => {
          fetch("https://localhost:7242/api/Customers").then((res) => res.json()).then((tomb) => setAdat(tomb.map(({id,name}) =>({id,name}))))
      };
  
          const fetchIdAlapjan = () => {
          fetch(`https://localhost:7242/api/Customers/${inputId}`).then((res) => res.json()).then((obj) => setAdat(obj? [{id: obj.id, name : obj.name}] : []))
      };
  
  
      return (
          <>
              <div className="container">
                  <div className="row m-5 p-5 border" style={{ gap: 12 }}>
                      <button onClick={fetchOsszes} className="btn btn-primary">Összes adat lekérése</button>
  
                      <input
                          type="number"
                          value={inputId}
                          onChange={(e) => setInputId(e.target.value)} 
                          placeholder="Add meg az ID-t"
                          className="form-control"
                          style={{ maxWidth: 200 }}
                      />
                      <button onClick={fetchIdAlapjan} className="btn btn-secondary">Lekérés ID alapján</button>
  
                      <div style={{ marginTop: 16, width: '100%' }}>
                          <Kiiratas elem={adat} />
                      </div>
                  </div>
              </div>
          </>
      );
}

export default Lekerdezes