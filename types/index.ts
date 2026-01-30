export interface Pet {
  id: string;
  name: string;
  type: string;
  breed: string;
  age: string;
  image_url: string;
  distance: string;
  description: string;
  is_favorite: boolean;
  created_at: string;
}

export interface VolunteerRole {
  id: string;
  title: string;
  icon: string;
  time: string;
  location: string;
}

export interface AdoptionApplication {
  id: string;
  full_name: string;
  environment: string;
  has_current_pets: boolean;
  experience: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export interface VolunteerApplication {
  id: string;
  role_id: string;
  full_name: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}
