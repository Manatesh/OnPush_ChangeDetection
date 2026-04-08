import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

// Import your root and feature components
import { AppComponent } from './app.component';
import { ProductComponent } from './product/product.component';

@NgModule({
  declarations: [
    AppComponent,        // Root component
    ProductComponent     // Your feature component
  ],
  imports: [
    BrowserModule        // Required for running in the browser
  ],
  providers: [],
  bootstrap: [AppComponent]  // Bootstraps the root component
})
export class AppModule {}
