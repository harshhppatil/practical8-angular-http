import { Component, OnInit } from '@angular/core';
import { ApiService }        from '../../services/api';

@Component({ 
  selector: 'app-home', 
  templateUrl: './home.html',
  standalone: false // Ensure this matches your Practical 8 setup
})
export class HomeComponent implements OnInit {
  stats: { posts: number; users: number; comments: number } | null = null;
  loading = true;
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
  console.log("🚀 HomeComponent: Asking for data...");
  
  this.api.getDashboardStats().subscribe({
    next: (data) => { 
      // Add this log to your code!
      console.log("✅ HomeComponent: Data received!", data);
      this.stats = data; 
      this.loading = false; 
    },
    error: (err) => { 
      console.error("❌ HomeComponent: API Error!", err);
      this.error = err.message; 
      this.loading = false; 
    },
  });
}}