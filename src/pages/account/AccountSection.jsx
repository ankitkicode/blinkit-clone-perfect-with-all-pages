import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import toast from 'react-hot-toast';
import { useAuthStore, useLocationStore } from '../../store';
import { getNotificationsByUser } from '../../data/users';
import { formatPrice, getRelativeTime } from '../../utils/helpers';

const AccountSection = ({ title, description, actionLabel = 'Back to Account' }) => {
  const navigate = useNavigate();
  const { user, updateProfile } = useAuthStore();
  const {
    selectedAddress,
    getUserAddresses,
    initializeSavedAddresses,
    addSavedAddress,
    updateSavedAddress,
    removeSavedAddress,
    setDefaultAddress,
    setSelectedAddress,
  } = useLocationStore();
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profileEmail, setProfileEmail] = useState(user?.email || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');
  const [emailOffers, setEmailOffers] = useState(Boolean(user?.preferences?.emailOffers));
  const [smsUpdates, setSmsUpdates] = useState(Boolean(user?.preferences?.smsUpdates));
  const [notificationsEnabled, setNotificationsEnabled] = useState(Boolean(user?.preferences?.notifications ?? true));
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [addressForm, setAddressForm] = useState({
    type: 'home',
    name: user?.name || '',
    phone: user?.phone || '',
    addressLine1: '',
    addressLine2: '',
    area: '',
    city: '',
    state: '',
    pincode: '',
    isDefault: false,
  });
  const [editAddressForm, setEditAddressForm] = useState({
    type: 'home',
    name: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    area: '',
    city: '',
    state: '',
    pincode: '',
    isDefault: false,
  });

  React.useEffect(() => {
    initializeSavedAddresses(user?.id);
  }, [initializeSavedAddresses, user?.id]);

  const sectionKey = useMemo(() => {
    const value = title.toLowerCase();
    if (value.includes('profile')) return 'profile';
    if (value.includes('address')) return 'addresses';
    if (value.includes('wallet')) return 'wallet';
    if (value.includes('notification')) return 'notifications';
    if (value.includes('setting')) return 'settings';
    if (value.includes('help')) return 'help';
    return 'default';
  }, [title]);

  const userAddresses = getUserAddresses(user?.id);
  const notifications = getNotificationsByUser(user?.id) || [];

  const handleProfileSave = () => {
    updateProfile({
      name: profileName,
      email: profileEmail,
      phone: profilePhone,
      preferences: {
        ...(user?.preferences || {}),
        emailOffers,
        smsUpdates,
        notifications: notificationsEnabled,
      },
    });
    toast.success('Changes saved successfully');
  };

  const handleAddressAdd = () => {
    if (!addressForm.addressLine1 || !addressForm.area || !addressForm.city || !addressForm.pincode) {
      toast.error('Please fill required address fields');
      return;
    }

    addSavedAddress(user?.id, addressForm);
    toast.success('Address added');
    setShowAddAddress(false);
    setAddressForm({
      type: 'home',
      name: user?.name || '',
      phone: user?.phone || '',
      addressLine1: '',
      addressLine2: '',
      area: '',
      city: '',
      state: '',
      pincode: '',
      isDefault: false,
    });
  };

  const beginAddressEdit = (address) => {
    setEditingAddressId(address.id);
    setEditAddressForm({
      type: address.type || 'home',
      name: address.name || '',
      phone: address.phone || '',
      addressLine1: address.addressLine1 || '',
      addressLine2: address.addressLine2 || '',
      area: address.area || '',
      city: address.city || '',
      state: address.state || '',
      pincode: address.pincode || '',
      isDefault: Boolean(address.isDefault),
    });
  };

  const handleAddressUpdate = () => {
    if (!editingAddressId) return;

    if (!editAddressForm.addressLine1 || !editAddressForm.area || !editAddressForm.city || !editAddressForm.pincode) {
      toast.error('Please fill required address fields');
      return;
    }

    updateSavedAddress(editingAddressId, editAddressForm);
    setEditingAddressId(null);
    toast.success('Address updated');
  };

  const renderContent = () => {
    if (sectionKey === 'profile') {
      return (
        <div className="space-y-4 text-left">
          <Input value={profileName} onChange={(e) => setProfileName(e.target.value)} placeholder="Full Name" />
          <Input value={profileEmail} onChange={(e) => setProfileEmail(e.target.value)} placeholder="Email" type="email" />
          <Input value={profilePhone} onChange={(e) => setProfilePhone(e.target.value)} placeholder="Phone" />
          <div className="pt-2">
            <Button onClick={handleProfileSave}>Save Profile</Button>
          </div>
        </div>
      );
    }

    if (sectionKey === 'addresses') {
      return (
        <div className="space-y-3 text-left">
          <div className="flex justify-end">
            <Button className="w-full sm:w-auto" variant="outline" onClick={() => setShowAddAddress((value) => !value)}>
              {showAddAddress ? 'Cancel' : 'Add Address'}
            </Button>
          </div>

          {showAddAddress && (
            <div className="rounded-lg border p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input value={addressForm.name} onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })} placeholder="Name" />
              <Input value={addressForm.phone} onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })} placeholder="Phone" />
              <Input value={addressForm.addressLine1} onChange={(e) => setAddressForm({ ...addressForm, addressLine1: e.target.value })} placeholder="Address Line 1" className="sm:col-span-2" />
              <Input value={addressForm.addressLine2} onChange={(e) => setAddressForm({ ...addressForm, addressLine2: e.target.value })} placeholder="Address Line 2" className="sm:col-span-2" />
              <Input value={addressForm.area} onChange={(e) => setAddressForm({ ...addressForm, area: e.target.value })} placeholder="Area" />
              <Input value={addressForm.city} onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })} placeholder="City" />
              <Input value={addressForm.state} onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })} placeholder="State" />
              <Input value={addressForm.pincode} onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })} placeholder="Pincode" />
              <label className="sm:col-span-2 inline-flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" checked={addressForm.isDefault} onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })} />
                Set as default address
              </label>
              <div className="sm:col-span-2">
                <Button onClick={handleAddressAdd}>Save Address</Button>
              </div>
            </div>
          )}

          {selectedAddress && (
            <div className="rounded-lg border border-primary-200 bg-primary-50 p-4">
              <p className="text-sm font-semibold text-primary-800">Current Selected Address</p>
              <p className="text-sm text-primary-700 mt-1">{selectedAddress.area}, {selectedAddress.city}</p>
            </div>
          )}
          {userAddresses.length === 0 ? (
            <p className="text-gray-600">No saved addresses found for your account.</p>
          ) : (
            userAddresses.map((address) => (
              <div key={address.id} className="rounded-lg border p-4">
                {editingAddressId === address.id ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input value={editAddressForm.name} onChange={(e) => setEditAddressForm({ ...editAddressForm, name: e.target.value })} placeholder="Name" />
                    <Input value={editAddressForm.phone} onChange={(e) => setEditAddressForm({ ...editAddressForm, phone: e.target.value })} placeholder="Phone" />
                    <Input value={editAddressForm.addressLine1} onChange={(e) => setEditAddressForm({ ...editAddressForm, addressLine1: e.target.value })} placeholder="Address Line 1" className="sm:col-span-2" />
                    <Input value={editAddressForm.addressLine2} onChange={(e) => setEditAddressForm({ ...editAddressForm, addressLine2: e.target.value })} placeholder="Address Line 2" className="sm:col-span-2" />
                    <Input value={editAddressForm.area} onChange={(e) => setEditAddressForm({ ...editAddressForm, area: e.target.value })} placeholder="Area" />
                    <Input value={editAddressForm.city} onChange={(e) => setEditAddressForm({ ...editAddressForm, city: e.target.value })} placeholder="City" />
                    <Input value={editAddressForm.state} onChange={(e) => setEditAddressForm({ ...editAddressForm, state: e.target.value })} placeholder="State" />
                    <Input value={editAddressForm.pincode} onChange={(e) => setEditAddressForm({ ...editAddressForm, pincode: e.target.value })} placeholder="Pincode" />
                    <label className="sm:col-span-2 inline-flex items-center gap-2 text-sm text-gray-700">
                      <input type="checkbox" checked={editAddressForm.isDefault} onChange={(e) => setEditAddressForm({ ...editAddressForm, isDefault: e.target.checked })} />
                      Set as default address
                    </label>
                    <div className="sm:col-span-2 flex gap-2">
                      <Button size="sm" onClick={handleAddressUpdate}>Save</Button>
                      <Button size="sm" variant="outline" onClick={() => setEditingAddressId(null)}>Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-medium text-gray-900 break-words">{address.type.toUpperCase()} - {address.name}</p>
                      <div className="flex flex-wrap items-center gap-2">
                        {!address.isDefault && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="whitespace-nowrap"
                            onClick={() => {
                              setDefaultAddress(user?.id, address.id);
                              toast.success('Default address updated');
                            }}
                          >
                            Set Default
                          </Button>
                        )}
                        <Button size="sm" variant="ghost" onClick={() => beginAddressEdit(address)}>Edit</Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="whitespace-nowrap"
                          onClick={() => {
                            setSelectedAddress(address);
                            toast.success('Address selected');
                          }}
                        >
                          Use
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-600 whitespace-nowrap"
                          onClick={() => {
                            removeSavedAddress(address.id);
                            toast.success('Address removed');
                          }}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1 break-words">{address.addressLine1}, {address.addressLine2}</p>
                    <p className="text-sm text-gray-600 break-words">{address.area}, {address.city} - {address.pincode}</p>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      );
    }

    if (sectionKey === 'wallet') {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          <div className="rounded-lg border p-4">
            <p className="text-sm text-gray-500">Wallet Balance</p>
            <p className="text-2xl font-bold text-gray-900">{formatPrice(user?.walletBalance || 0)}</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-gray-500">Available Credits</p>
            <p className="text-2xl font-bold text-gray-900">{user?.credits || 0}</p>
          </div>
        </div>
      );
    }

    if (sectionKey === 'notifications') {
      return (
        <div className="space-y-3 text-left">
          {notifications.length === 0 ? (
            <p className="text-gray-600">No notifications available.</p>
          ) : (
            notifications.map((notification) => (
              <div key={notification.id} className="rounded-lg border p-4">
                <p className="font-medium text-gray-900">{notification.title}</p>
                <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                <p className="text-xs text-gray-500 mt-2">{getRelativeTime(notification.timestamp)}</p>
              </div>
            ))
          )}
        </div>
      );
    }

    if (sectionKey === 'settings') {
      return (
        <div className="space-y-3 text-left">
          <label className="flex items-center justify-between rounded-lg border p-4">
            <span className="text-gray-700">App Notifications</span>
            <input type="checkbox" checked={notificationsEnabled} onChange={(e) => setNotificationsEnabled(e.target.checked)} />
          </label>
          <label className="flex items-center justify-between rounded-lg border p-4">
            <span className="text-gray-700">Email Offers</span>
            <input type="checkbox" checked={emailOffers} onChange={(e) => setEmailOffers(e.target.checked)} />
          </label>
          <label className="flex items-center justify-between rounded-lg border p-4">
            <span className="text-gray-700">SMS Updates</span>
            <input type="checkbox" checked={smsUpdates} onChange={(e) => setSmsUpdates(e.target.checked)} />
          </label>
          <div className="pt-2">
            <Button onClick={handleProfileSave}>Save Settings</Button>
          </div>
        </div>
      );
    }

    if (sectionKey === 'help') {
      return (
        <div className="space-y-3 text-left">
          <div className="rounded-lg border p-4">
            <p className="font-medium text-gray-900">How to track my order?</p>
            <p className="text-sm text-gray-600 mt-1">Go to My Orders and open any order to view live status updates.</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="font-medium text-gray-900">How to apply coupon?</p>
            <p className="text-sm text-gray-600 mt-1">Open Cart, click coupon section and apply an active offer code.</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="font-medium text-gray-900">Need support?</p>
            <p className="text-sm text-gray-600 mt-1">Email: support@basketnow.com</p>
          </div>
        </div>
      );
    }

    return <p className="text-gray-600">{description}</p>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center h-16 gap-3">
            <button
              onClick={() => navigate('/account')}
              className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">{actionLabel}</span>
              <span className="sm:hidden">Back</span>
            </button>
            <h1 className="text-base sm:text-lg font-semibold text-gray-900 truncate">{title}</h1>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Card className="w-full">
          <CardContent className="p-5 sm:p-8 space-y-5">
            <p className="text-gray-600">{description}</p>
            {renderContent()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AccountSection;