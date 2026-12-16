
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode
} from 'react';

import api from '../services/api';
import { useAuth } from './AuthContext';

export interface Address {
  id: string;
  name: string;
  phone: string;
  email: string;
  house: string;
  street: string;
  city: string;
  state: string;
  pin: string;
  type: 'Home' | 'Work' | 'Other';
  isDefault: boolean;
}

interface AddressContextType {
  addresses: Address[];
  addAddress: (address: Omit<Address, 'id'>) => Promise<Address | null>;
  editAddress: (id: string, address: Omit<Address, 'id'>) => Promise<void>;
  deleteAddress: (id: string) => Promise<void>;
  setDefaultAddress: (id: string) => Promise<void>;
  loading: boolean;
}

const AddressContext = createContext<AddressContextType | undefined>(
  undefined
);

const mapToFrontend = (item: any): Address => ({
  id: item.id,
  name: item.type || 'Home',
  phone: '',
  email: '',
  house: '',
  street: item.street || '',
  city: item.city || '',
  state: item.state || '',
  pin: item.postal_code || '',
  type: item.type || 'Home',
  isDefault: item.is_default || false
});

const mapToBackend = (address: Omit<Address, 'id'>) => ({
  type: address.type,
  street: [address.house, address.street].filter(Boolean).join(', '),
  city: address.city,
  state: address.state,
  postal_code: address.pin,
  country: 'India',
  is_default: address.isDefault
});

export const AddressProvider = ({
  children
}: {
  children: ReactNode;
}) => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);

  const { isAuthenticated } = useAuth();

  const fetchAddresses = async () => {
    if (!isAuthenticated) {
      setAddresses([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      const response = await api.get('customers/addresses/');
      const data = response.data.results ?? response.data;

      setAddresses(data.map(mapToFrontend));
    } catch (error) {
      console.error('Failed to load addresses:', error);
      setAddresses([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, [isAuthenticated]);

  const addAddress = async (
    address: Omit<Address, 'id'>
  ): Promise<Address | null> => {
    try {
      const response = await api.post(
        'customers/addresses/',
        mapToBackend(address)
      );

      const newAddress = mapToFrontend(response.data);

      await fetchAddresses();

      return newAddress;
    } catch (error: any) {
      console.error('Failed to add address:', error.response?.data || error);

      const message =
        error.response?.data?.detail ||
        JSON.stringify(error.response?.data) ||
        'Failed to save address.';

      throw new Error(message);
    }
  };

  const editAddress = async (
    id: string,
    address: Omit<Address, 'id'>
  ): Promise<void> => {
    try {
      await api.put(
        `customers/addresses/${id}/`,
        mapToBackend(address)
      );

      await fetchAddresses();
    } catch (error) {
      console.error('Failed to update address:', error);
      throw error;
    }
  };

  const deleteAddress = async (id: string): Promise<void> => {
    try {
      await api.delete(`customers/addresses/${id}/`);
      await fetchAddresses();
    } catch (error) {
      console.error('Failed to delete address:', error);
      throw error;
    }
  };

  const setDefaultAddress = async (id: string): Promise<void> => {
    const selected = addresses.find(address => address.id === id);

    if (!selected) return;

    await editAddress(id, {
      ...selected,
      isDefault: true
    });
  };

  return (
    <AddressContext.Provider
      value={{
        addresses,
        addAddress,
        editAddress,
        deleteAddress,
        setDefaultAddress,
        loading
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};

export const useAddress = () => {
  const context = useContext(AddressContext);

  if (!context) {
    throw new Error(
      'useAddress must be used within an AddressProvider'
    );
  }

  return context;
};
