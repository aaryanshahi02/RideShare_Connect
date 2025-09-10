import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ onToggleRideStatus, hasActiveRide }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);
  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  const navigationItems = [
    { label: 'Dashboard', path: '/user-dashboard', icon: 'LayoutDashboard' },
    { label: 'Find Rides', path: '/ride-search', icon: 'Search' },
    { label: 'Offer Ride', path: '/create-ride-offer', icon: 'Plus' },
    { label: 'My Rides', path: '/my-rides', icon: 'Car' },
  ];

  const notifications = [
    {
      id: 1,
      type: 'ride_request',
      title: 'New ride request',
      message: 'Sarah wants to join your ride to Downtown',
      time: '2 min ago',
      unread: true
    },
    {
      id: 2,
      type: 'ride_confirmed',
      title: 'Ride confirmed',
      message: 'Your ride with Mike has been confirmed',
      time: '15 min ago',
      unread: true
    },
    {
      id: 3,
      type: 'payment',
      title: 'Payment received',
      message: 'You received Rs.12.50 for your last ride',
      time: '1 hour ago',
      unread: false
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef?.current && !profileRef?.current?.contains(event?.target)) {
        setIsProfileOpen(false);
      }
      if (notificationRef?.current && !notificationRef?.current?.contains(event?.target)) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleNotificationClick = (notification) => {
    if (notification?.type === 'ride_request') {
      navigate('/my-rides');
    } else if (notification?.type === 'ride_confirmed') {
      navigate('/ride-details');
    }
    setIsNotificationOpen(false);
  };

  const handleLogout = () => {
    navigate('/user-login');
    setIsProfileOpen(false);
  };

  const isActive = (path) => location?.pathname === path;

  if (location?.pathname === '/user-login') {
    return null;
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo */}
        <div className="flex items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Car" size={20} color="white" />
            </div>
            <span className="text-xl font-semibold text-foreground">RideShare Connect</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <Button
              key={item?.path}
              variant={isActive(item?.path) ? "default" : "ghost"}
              onClick={() => handleNavigation(item?.path)}
              iconName={item?.icon}
              iconPosition="left"
              iconSize={18}
              className="px-4 py-2"
            >
              {item?.label}
            </Button>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-3">
          {/* Active Ride Status Toggle */}
          {hasActiveRide && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleRideStatus}
              className="relative"
              title="Toggle ride status"
            >
              <Icon name="Navigation" size={20} />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-2 h-2" />
            </Button>
          )}

          {/* Notifications */}
          <div className="relative" ref={notificationRef}>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              className="relative"
            >
              <Icon name="Bell" size={20} />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notificationCount}
                </span>
              )}
            </Button>

            {isNotificationOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-popover border border-border rounded-lg shadow-elevation-3 z-50">
                <div className="p-4 border-b border-border">
                  <h3 className="font-semibold text-popover-foreground">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications?.map((notification) => (
                    <div
                      key={notification?.id}
                      className={`p-4 border-b border-border cursor-pointer hover:bg-muted transition-colors ${
                        notification?.unread ? 'bg-muted/50' : ''
                      }`}
                      onClick={() => handleNotificationClick(notification)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          notification?.unread ? 'bg-primary' : 'bg-muted-foreground'
                        }`} />
                        <div className="flex-1">
                          <p className="font-medium text-sm text-popover-foreground">
                            {notification?.title}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {notification?.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {notification?.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-border">
                  <Button variant="ghost" size="sm" fullWidth>
                    View all notifications
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="rounded-full"
            >
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={18} color="white" />
              </div>
            </Button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-elevation-3 z-50">
                <div className="p-4 border-b border-border">
                  <p className="font-medium text-popover-foreground">John Doe</p>
                  <p className="text-sm text-muted-foreground">john.doe@email.com</p>
                </div>
                <div className="py-2">
                  <button
                    className="w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors flex items-center space-x-2"
                    onClick={() => {
                      setIsProfileOpen(false);
                      // Navigate to profile settings
                    }}
                  >
                    <Icon name="Settings" size={16} />
                    <span>Settings</span>
                  </button>
                  <button
                    className="w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors flex items-center space-x-2"
                    onClick={() => {
                      setIsProfileOpen(false);
                      // Navigate to payment methods
                    }}
                  >
                    <Icon name="CreditCard" size={16} />
                    <span>Payment Methods</span>
                  </button>
                  <button
                    className="w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-colors flex items-center space-x-2"
                    onClick={() => {
                      setIsProfileOpen(false);
                      // Navigate to help
                    }}
                  >
                    <Icon name="HelpCircle" size={16} />
                    <span>Help & Support</span>
                  </button>
                </div>
                <div className="border-t border-border py-2">
                  <button
                    className="w-full px-4 py-2 text-left text-sm text-error hover:bg-muted transition-colors flex items-center space-x-2"
                    onClick={handleLogout}
                  >
                    <Icon name="LogOut" size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-40">
        <div className="flex items-center justify-around py-2">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-colors ${
                isActive(item?.path)
                  ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={item?.icon} size={20} />
              <span className="text-xs font-medium">{item?.label}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;