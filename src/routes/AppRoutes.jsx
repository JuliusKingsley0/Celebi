import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";
import Search from "../pages/Search/Search";
import Library from "../pages/Library/Library";
import Details from "../pages/Details/Details";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/library" element={<Library />} />
        <Route path="/details/:type/:id" element={<Details />} />
      </Route>
    </Routes>
  );
}