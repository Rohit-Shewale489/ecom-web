import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email, password) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser({
      id: '1',
      name: 'John Doe',
      email: email,
      phone: '+91 9876543210',
      avatar: null,
      addresses: [
        {
          id: '1',
          label: 'Home',
          address: '123 Main Street, Apartment 4B',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
          isDefault: true,
        },
        {
          id: '2',
          label: 'Office',
          address: '456 Business Park, Tower A',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400051',
          isDefault: false,
        },
      ],
    });
    setIsLoading(false);
    return true;
  };

  const signup = async (name, email, password) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser({
      id: '1',
      name: name,
      email: email,
      phone: '',
      avatar: null,
      addresses: [],
    });
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  const addAddress = (address) => {
    const newAddress = { ...address, id: Date.now().toString() };
    setUser(prev => ({
      ...prev,
      addresses: [...(prev.addresses || []), newAddress],
    }));
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAuthenticated: !!user,
      login,
      signup,
      logout,
      updateProfile,
      addAddress,
    }}>
      {children}
    </AuthContext.Provider>
  );
};
