import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { addresses as seedAddresses } from '../data/users';

export const useLocationStore = create(
  persist(
    (set, get) => ({
      currentLocation: null,
      selectedAddress: null,
      savedAddresses: [],
      isLocationPermissionGranted: false,
      isDetectingLocation: false,
      
      // Actions
      setCurrentLocation: (location) => {
        set({ currentLocation: location });
      },
      
      setSelectedAddress: (address) => {
        set({ selectedAddress: address });
      },

      initializeSavedAddresses: (userId) => {
        if (!userId) return;

        const existing = get().savedAddresses.filter((address) => address.userId === userId);
        if (existing.length > 0) return;

        const fallback = seedAddresses.filter((address) => address.userId === userId);
        if (fallback.length > 0) {
          set({ savedAddresses: [...get().savedAddresses, ...fallback] });
        }
      },

      getUserAddresses: (userId) => {
        if (!userId) return [];
        return get().savedAddresses.filter((address) => address.userId === userId);
      },

      addSavedAddress: (userId, payload) => {
        if (!userId) return;

        const newAddress = {
          id: `addr_${Date.now()}`,
          userId,
          type: payload.type || 'home',
          name: payload.name || 'Address',
          phone: payload.phone || '',
          addressLine1: payload.addressLine1 || '',
          addressLine2: payload.addressLine2 || '',
          landmark: payload.landmark || '',
          area: payload.area || '',
          city: payload.city || '',
          state: payload.state || '',
          pincode: payload.pincode || '',
          coordinates: payload.coordinates || null,
          isDefault: payload.isDefault ?? false,
        };

        let nextAddresses = [...get().savedAddresses];

        if (newAddress.isDefault) {
          nextAddresses = nextAddresses.map((address) =>
            address.userId === userId ? { ...address, isDefault: false } : address
          );
        }

        nextAddresses.push(newAddress);

        set({
          savedAddresses: nextAddresses,
          selectedAddress: newAddress,
        });
      },

      updateSavedAddress: (addressId, updates) => {
        const current = get().savedAddresses;
        const target = current.find((address) => address.id === addressId);
        if (!target) return;

        let nextAddresses = [...current];

        if (updates.isDefault) {
          nextAddresses = nextAddresses.map((address) =>
            address.userId === target.userId ? { ...address, isDefault: false } : address
          );
        }

        nextAddresses = nextAddresses.map((address) =>
          address.id === addressId ? { ...address, ...updates } : address
        );

        const nextSelected = get().selectedAddress?.id === addressId
          ? { ...get().selectedAddress, ...updates }
          : get().selectedAddress;

        set({ savedAddresses: nextAddresses, selectedAddress: nextSelected });
      },

      removeSavedAddress: (addressId) => {
        const remaining = get().savedAddresses.filter((address) => address.id !== addressId);
        const selected = get().selectedAddress;

        set({
          savedAddresses: remaining,
          selectedAddress: selected?.id === addressId ? null : selected,
        });
      },

      setDefaultAddress: (userId, addressId) => {
        const nextAddresses = get().savedAddresses.map((address) => {
          if (address.userId !== userId) return address;
          return { ...address, isDefault: address.id === addressId };
        });

        const defaultAddress = nextAddresses.find((address) => address.id === addressId);
        set({
          savedAddresses: nextAddresses,
          selectedAddress: defaultAddress || get().selectedAddress,
        });
      },
      
      setLocationPermission: (granted) => {
        set({ isLocationPermissionGranted: granted });
      },
      
      setDetectingLocation: (isDetecting) => {
        set({ isDetectingLocation: isDetecting });
      },
      
      detectLocation: () => {
        set({ isDetectingLocation: true });
        
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const location = {
                lat: position.coords.latitude,
                lng: position.coords.longitude,
                accuracy: position.coords.accuracy
              };
              
              set({
                currentLocation: location,
                isDetectingLocation: false,
                isLocationPermissionGranted: true
              });
              
              // In a real app, you would reverse geocode to get address
              // For now, we'll use a mock address
              const mockAddress = {
                id: 'current',
                userId: 'guest',
                type: 'current',
                name: 'Current Location',
                addressLine1: 'Detected Location',
                area: 'Near You',
                city: 'Your City',
                state: 'Your State',
                pincode: '000000',
                coordinates: location,
                isDefault: false
              };
              
              set({ selectedAddress: mockAddress });
            },
            (error) => {
              console.error('Error getting location:', error);
              set({
                isDetectingLocation: false,
                isLocationPermissionGranted: false
              });
            }
          );
        } else {
          set({
            isDetectingLocation: false,
            isLocationPermissionGranted: false
          });
        }
      },
      
      clearLocation: () => {
        set({
          currentLocation: null,
          selectedAddress: null,
          isLocationPermissionGranted: false
        });
      }
    }),
    {
      name: 'location-storage',
      partialize: (state) => ({
        selectedAddress: state.selectedAddress,
        savedAddresses: state.savedAddresses,
        isLocationPermissionGranted: state.isLocationPermissionGranted
      })
    }
  )
);