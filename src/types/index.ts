export interface Cow {
  name: string;
  nickname: string;
  breed: string;
  age: number;
  weight: string;
  milkPerDay: string;
  location: string;
  bio: string;
  personality: string[];
  photos: Photo[];
  contact: Contact;
}

export interface Photo {
  src: string;
  alt: string;
}

export interface Contact {
  farm: string;
  phone: string;
  email: string;
  address: string;
}
