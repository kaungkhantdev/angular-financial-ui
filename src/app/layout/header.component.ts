import { Component } from "@angular/core";

@Component({
    selector: 'app-header',
    template: `
     <!-- Header -->
    <header class="bg-white py-4">
        <div class="flex items-center justify-between">
            <!-- Logo -->
            <div class="flex items-center space-x-4">
                <div class="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                    <i class="fas fa-wallet text-white text-sm"></i>
                </div>
            </div>
            
            <!-- Navigation -->
            <nav class="flex items-center space-x-8">
                <a href="#" class="flex items-center space-x-2 text-gray-900 font-medium">
                    <i class="fas fa-home"></i>
                    <span>Home</span>
                </a>
                <a href="#" class="flex items-center space-x-2 text-gray-500">
                    <i class="fas fa-exchange-alt"></i>
                    <span>Cashflow</span>
                </a>
                <a href="#" class="flex items-center space-x-2 text-gray-500">
                    <i class="fas fa-chart-line"></i>
                    <span>Net Worth</span>
                </a>
            </nav>
            
            <!-- Profile -->
            <div class="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                <i class="fas fa-user text-gray-600"></i>
            </div>
        </div>
    </header>
    `,
})
export class HeaderComponent {}