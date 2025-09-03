import { Component } from "@angular/core";
import { DashboardSummaryComponent } from "./summary.component";
import { DashboardCardsComponent } from "./cards.component";
import { DashboardTransitionComponent } from "./transitions.component";

@Component({
    selector: 'dashboard',
    imports: [
        DashboardSummaryComponent, 
        DashboardCardsComponent, 
        DashboardTransitionComponent
    ],
    template: `
    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-6 py-8">
        <!-- Summary Section -->
        <dashboard-summary />
        <dashboard-cards />

        <!-- Transactions Section -->
        <dashboard-transition />
    </main>
    `,
})
export class DashboardComponent {}