import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() 
{
    return(
        <div>
            <ul>
                <NavLink to={"Home"}>
                    <li>Home</li>
                </NavLink>
                <NavLink to={"Lekerdezes"}>
                    <li>lekerdezes</li>
                </NavLink>
                <NavLink to={"Post"}>
                    <li>Post</li>
                </NavLink>
                <NavLink to={"Modositas"}>
                    <li>Modositas</li>
                </NavLink>

            </ul>
        </div>
    )
}

export default Navbar