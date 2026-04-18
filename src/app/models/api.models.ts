// Typed interfaces for JSONPlaceholder API responses.
// HttpClient<T> uses these to provide compile-time type safety.
export interface Post {
  userId: number;
  id:     number;
  title:  string;
  body:   string;
}

export interface Comment {
  postId: number;
  id:     number;
  name:   string;
  email:  string;
  body:   string;
}

export interface User {
  id:       number;
  name:     string;
  username: string;
  email:    string;
  phone:    string;
  website:  string;
  company:  { name: string; catchPhrase: string };
  address:  { city: string; street: string };
}
