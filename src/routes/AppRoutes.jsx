import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Home from "../pages/Home";
import Matches from "../pages/Matches";
import Bet from "../pages/Bet";
import Ranking from "../pages/Ranking";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/bet/:id" element={<Bet />} />
            <Route path="/ranking" element={<Ranking />} />
        </Routes>
    );
}