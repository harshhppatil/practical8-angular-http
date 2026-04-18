import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
// 1. Import HttpClient and Interceptor tools [cite: 118-119]
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { AppComponent } from './app.component';

// 2. Import your components with their full "Component" names [cite: 122-128]
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './components/home/home.component';
import { PostListComponent } from './components/post-list/post-list.component';
import { PostDetailComponent } from './components/post-detail/post-detail.component';
import { PostFormComponent } from './components/post-form/post-form.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { NotFoundComponent } from './components/not-found/not-found.component';

// 3. Import the Interceptor you generated [cite: 129]
import { HttpLoggerInterceptor } from './interceptors/http-logger-interceptor';

@NgModule({
  declarations: [
    AppComponent, 
    NavbarComponent, 
    HomeComponent, 
    PostListComponent, 
    PostDetailComponent, 
    PostFormComponent, 
    UserListComponent, 
    NotFoundComponent
  ],
  // 4. Add HttpClientModule to the imports array [cite: 135]
  imports: [
    BrowserModule, 
    AppRoutingModule, 
    FormsModule, 
    HttpClientModule
  ],
  // 5. Configure the HTTP Interceptor [cite: 136-140]
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: HttpLoggerInterceptor,
    multi: true // This allows you to have multiple interceptors later if needed
  }],
  bootstrap: [AppComponent]
})
export class AppModule {}