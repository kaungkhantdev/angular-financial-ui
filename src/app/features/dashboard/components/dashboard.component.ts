import { Component } from "@angular/core";

@Component({
    selector: 'dashboard',
    template: `
    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-6 py-8">
        <!-- Summary Section -->
        <div class="mb-8">
            <div class="flex items-center justify-between mb-6">
                <h1 class="text-3xl font-bold text-gray-900">Summary</h1>
                <select class="border border-gray-300 rounded-lg px-4 py-2 bg-white">
                    <option>2023</option>
                    <option>2022</option>
                    <option>2021</option>
                </select>
            </div>

            <!-- Net Total Card -->
            <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-600 text-sm mb-1">Net Total</p>
                        <h2 class="text-3xl font-bold text-gray-900 mb-1">218.493,21€</h2>
                        <p class="text-red-500 text-sm">-1,3% from last year</p>
                    </div>
                    <div class="relative">
                        <!-- Progress Bar -->
                        <div class="w-64 h-3 bg-gray-200 rounded-full overflow-hidden">
                            <div class="flex h-full">
                                <div class="bg-red-500 h-full" style="width: 40%"></div>
                                <div class="bg-blue-500 h-full" style="width: 22%"></div>
                                <div class="bg-yellow-500 h-full" style="width: 11%"></div>
                            </div>
                        </div>
                        <!-- Tooltip -->
                        <div class="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-2 rounded">
                            Expenses 73%
                            <div class="absolute top-full left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Financial Summary Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <!-- Income -->
                <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-green-600 text-sm font-medium">Income</span>
                        <span class="text-gray-400 text-sm">27%</span>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-2">135.780,47€</h3>
                    <p class="text-green-500 text-sm flex items-center">
                        <i class="fas fa-arrow-up mr-1"></i>
                        13% vs last year
                    </p>
                </div>

                <!-- Expenses -->
                <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-red-600 text-sm font-medium">Expenses</span>
                        <span class="text-gray-400 text-sm">73%</span>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-2">87.600,34€</h3>
                    <p class="text-green-500 text-sm flex items-center">
                        <i class="fas fa-arrow-up mr-1"></i>
                        +4% vs last year
                    </p>
                </div>

                <!-- Investment -->
                <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-blue-600 text-sm font-medium">Investment</span>
                        <span class="text-gray-400 text-sm">21%</span>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-2">48.500,00€</h3>
                    <p class="text-red-500 text-sm flex items-center">
                        <i class="fas fa-arrow-down mr-1"></i>
                        -8% vs last year
                    </p>
                </div>

                <!-- Savings -->
                <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-yellow-600 text-sm font-medium">Savings</span>
                        <span class="text-gray-400 text-sm">6%</span>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-2">23.435,00€</h3>
                    <p class="text-green-500 text-sm flex items-center">
                        <i class="fas fa-arrow-up mr-1"></i>
                        3% vs last year
                    </p>
                </div>
            </div>
        </div>

        <!-- Transactions Section -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Transactions List -->
            <div class="lg:col-span-2">
                <div class="bg-white rounded-xl shadow-sm border border-gray-200">
                    <div class="p-6 border-b border-gray-200">
                        <div class="flex items-center justify-between mb-4">
                            <h2 class="text-xl font-bold text-gray-900">Transactions</h2>
                            <button class="bg-gray-900 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                                <i class="fas fa-plus"></i>
                                <span>Add</span>
                            </button>
                        </div>
                        <p class="text-gray-600 text-sm">You had 2 incomes and 23 expenses this month</p>
                        
                        <!-- Filters -->
                        <div class="flex items-center space-x-4 mt-4">
                            <select class="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                                <option>Type</option>
                                <option>Income</option>
                                <option>Expense</option>
                            </select>
                            <select class="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                                <option>Category</option>
                                <option>Food</option>
                                <option>Transport</option>
                            </select>
                        </div>
                    </div>

                    <div class="p-6">
                        <!-- Today -->
                        <div class="mb-6">
                            <h3 class="text-sm font-medium text-gray-500 mb-3">Today</h3>
                            <div class="space-y-3">
                                <div class="flex items-center justify-between py-3">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                                            <i class="fab fa-netflix text-red-500"></i>
                                        </div>
                                        <div>
                                            <p class="font-medium text-gray-900">Netflix</p>
                                            <p class="text-sm text-gray-500">Streaming</p>
                                        </div>
                                    </div>
                                    <span class="font-medium text-gray-900">-17,99€</span>
                                </div>
                            </div>
                        </div>

                        <!-- Yesterday -->
                        <div>
                            <h3 class="text-sm font-medium text-gray-500 mb-3">Yesterday</h3>
                            <div class="space-y-3">
                                <div class="flex items-center justify-between py-3">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                                            <i class="fas fa-car text-red-500"></i>
                                        </div>
                                        <div>
                                            <p class="font-medium text-gray-900">Car payment</p>
                                            <p class="text-sm text-gray-500">Car</p>
                                        </div>
                                    </div>
                                    <span class="font-medium text-gray-900">-347,50€</span>
                                </div>

                                <div class="flex items-center justify-between py-3">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                            <i class="fas fa-shopping-cart text-blue-500"></i>
                                        </div>
                                        <div>
                                            <p class="font-medium text-gray-900">Food</p>
                                            <p class="text-sm text-gray-500">Groceries</p>
                                        </div>
                                    </div>
                                    <span class="font-medium text-gray-900">-27,19€</span>
                                </div>

                                <div class="flex items-center justify-between py-3">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                            <i class="fas fa-dollar-sign text-green-500"></i>
                                        </div>
                                        <div>
                                            <p class="font-medium text-gray-900">Salary</p>
                                            <p class="text-sm text-gray-500">Salary</p>
                                        </div>
                                    </div>
                                    <span class="font-medium text-green-600">+11.425€</span>
                                </div>
                            </div>
                        </div>

                        <button class="w-full mt-6 py-3 text-center text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                            Load More
                        </button>
                    </div>
                </div>
            </div>

            <!-- Categories Sidebar -->
            <div class="lg:col-span-1">
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div class="mb-4">
                        <input type="text" placeholder="Search..." class="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    </div>

                    <div class="space-y-6">
                        <!-- HOME -->
                        <div>
                            <h3 class="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">HOME</h3>
                            <div class="space-y-2">
                                <div class="flex items-center justify-between py-2">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                            <i class="fas fa-home text-green-600 text-xs"></i>
                                        </div>
                                        <span class="text-sm text-gray-700">Rent</span>
                                    </div>
                                    <div class="flex items-center space-x-2">
                                        <input type="checkbox" checked class="rounded">
                                        <span class="text-sm font-medium">-17,99€</span>
                                    </div>
                                </div>

                                <div class="flex items-center justify-between py-2">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                            <i class="fas fa-shopping-cart text-blue-600 text-xs"></i>
                                        </div>
                                        <span class="text-sm text-gray-700">Groceries</span>
                                    </div>
                                    <div class="flex items-center space-x-2">
                                        <input type="checkbox" class="rounded">
                                        <span class="text-sm font-medium">+10.548,12€</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- LEISURE -->
                        <div>
                            <h3 class="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">LEISURE</h3>
                            <div class="space-y-2">
                                <div class="flex items-center justify-between py-2">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                                            <i class="fas fa-play text-red-600 text-xs"></i>
                                        </div>
                                        <span class="text-sm text-gray-700">Streaming</span>
                                    </div>
                                    <input type="checkbox" class="rounded">
                                </div>

                                <div class="flex items-center justify-between py-2">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                                            <i class="fas fa-utensils text-orange-600 text-xs"></i>
                                        </div>
                                        <span class="text-sm text-gray-700">Restaurant</span>
                                    </div>
                                    <input type="checkbox" class="rounded">
                                </div>

                                <div class="flex items-center justify-between py-2">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                                            <i class="fas fa-coffee text-amber-600 text-xs"></i>
                                        </div>
                                        <span class="text-sm text-gray-700">Coffee</span>
                                    </div>
                                    <input type="checkbox" class="rounded">
                                </div>

                                <div class="flex items-center justify-between py-2">
                                    <div class="flex items-center space-x-3">
                                        <div class="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                                            <i class="fas fa-plane text-teal-600 text-xs"></i>
                                        </div>
                                        <span class="text-sm text-gray-700">Travel</span>
                                    </div>
                                    <input type="checkbox" class="rounded">
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="mt-6 pt-4 border-t border-gray-200">
                        <button class="text-sm text-gray-600 hover:text-gray-900">View all categories</button>
                        <br>
                        <button class="text-sm text-gray-600 hover:text-gray-900 mt-2">Add new category</button>
                    </div>
                </div>
            </div>
        </div>
    </main>
    `,
})
export class DashboardComponent {}