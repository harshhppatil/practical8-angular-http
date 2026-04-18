// All HTTP calls live here — components never use HttpClient directly.
// Each method returns a typed Observable for the component to subscribe.
import { Injectable }     from '@angular/core';
import { HttpClient,
         HttpParams }     from '@angular/common/http';
import { Observable,
         forkJoin,
         throwError }     from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { Post, Comment, User }  from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly BASE = 'https://jsonplaceholder.typicode.com';

  // ── Posts ─────────────────────────────────────────────────
  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.BASE}/posts`).pipe(
      tap((posts) => console.log(`[API] Fetched ${posts.length} posts`)),
      catchError(this.handleError),
    );
  }

  getPost(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.BASE}/posts/${id}`).pipe(
      catchError(this.handleError),
    );
  }

  getPostComments(postId: number): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.BASE}/posts/${postId}/comments`).pipe(
      catchError(this.handleError),
    );
  }

  // Creates post on JSONPlaceholder — returns 201 with fake ID
  createPost(data: Omit<Post, 'id'>): Observable<Post> {
    return this.http.post<Post>(`${this.BASE}/posts`, data).pipe(
      tap((p) => console.log(`[API] Created post with id: ${p.id}`)),
      catchError(this.handleError),
    );
  }

  // ── Users ─────────────────────────────────────────────────
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.BASE}/users`).pipe(
      catchError(this.handleError),
    );
  }

  // ── Dashboard — parallel requests using forkJoin ──────────
  getDashboardStats(): Observable<{ posts: number; users: number; comments: number }> {
    return forkJoin({
      posts:    this.http.get<Post[]>(`${this.BASE}/posts`),
      users:    this.http.get<User[]>(`${this.BASE}/users`),
      comments: this.http.get<Comment[]>(`${this.BASE}/comments`),
    }).pipe(
      map(({ posts, users, comments }) => ({
        posts:    posts.length,
        users:    users.length,
        comments: comments.length,
      })),
      catchError(this.handleError),
    );
  }

  // ── Centralised error handler ──────────────────────────────
  private handleError(err: any): Observable<never> {
    const message = err.error?.message ?? err.message ?? 'Unknown error';
    console.error('[API Error]', message);
    return throwError(() => new Error(message));
  }

  constructor(private http: HttpClient) {}
}

