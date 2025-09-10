import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import UserLogin from './pages/user-login';
import CreateRideOffer from './pages/create-ride-offer';
import UserDashboard from './pages/user-dashboard';
import MyRides from './pages/my-rides';
import RideSearch from './pages/ride-search';
import RideDetails from './pages/ride-details';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CreateRideOffer />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/create-ride-offer" element={<CreateRideOffer />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/my-rides" element={<MyRides />} />
        <Route path="/ride-search" element={<RideSearch />} />
        <Route path="/ride-details" element={<RideDetails />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
