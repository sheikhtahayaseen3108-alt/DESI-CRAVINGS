export interface RestaurantConfig {
  brandName: string;
  tagline: string;
  contactPerson: string;
  /** Display format shown in UI */
  primaryPhoneDisplay: string;
  /** Digits-only international format (without +) for wa.me links */
  whatsappNumber: string;
  /** Secondary number printed on the menu delivery banner (editable) */
  secondaryPhoneDisplay: string;
  secondaryPhoneRaw: string;
  locationText: string;
  googleMapsUrl: string;
  openingHours: string;
  /** Set delivery fee in PKR (0 means free/confirmed based on distance) */
  deliveryCharges: number;
  deliveryNote: string;
  currency: string;
  socialLinks: {
    instagram: string;
    facebook: string;
  };
}

export const restaurantConfig: RestaurantConfig = {
  brandName: 'DESI CRAVINGS',
  tagline: 'Desi Taste, Best Quality.',
  contactPerson: 'Husnain',
  primaryPhoneDisplay: '0321-7725127',
  whatsappNumber: '923217725127',
  secondaryPhoneDisplay: '+92 307 8096642',
  secondaryPhoneRaw: '+923078096642',
  locationText: 'Qazafi Chowk, Karim Park Bazar Lahore.',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Qazafi+Chowk+Karim+Park+Bazar+Lahore',
  openingHours: 'Daily: 1:00 PM – 2:00 AM (Confirm timing by call)',
  deliveryCharges: 0,
  deliveryNote: 'Confirmed by rider on dispatch',
  currency: 'Rs.',
  socialLinks: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
};
