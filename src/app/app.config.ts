import { ApplicationConfig, inject, provideWebMcpTools } from '@angular/core';

import { UserStore } from './user-store';

export const appConfig: ApplicationConfig = {
  providers: [
    provideWebMcpTools([
      {
        name: 'get_current_user_summary',
        description: 'Returns a summary of the current user.',
        inputSchema: { type: 'object', properties: {} },
        execute: () => {
          const user = inject(UserStore).currentUser();

          return {
            content: [
              {
                type: 'text',
                text: `Name: ${user.name}
                  Email: ${user.email}
                  Plan: ${user.plan}
                  Status: ${user.status}
                  Last login: ${user.lastLogin}
                  Open tickets: ${user.openTickets}`,
              },
            ],
          };
        },
      },
      {
        name: 'get_retention_risk',
        description: 'Analyzes the current account and explains retention risk.',
        inputSchema: { type: 'object', properties: {} },
        execute: () => {
          const store = inject(UserStore);
          const user = store.currentUser();
          const account = store.account();
          const isHighRisk = store.isHighRiskAccount();
      
          return {
            content: [
              {
                type: 'text',
                text: isHighRisk ?
                  // Is high risk
                  `${user.name} is currently considered high risk.
        
                  Reasons:
                  - ${account.daysSinceLastLogin} days since last login
                  - ${account.paymentFailures} recent payment failures
                  - ${account.unresolvedPriorityTickets} unresolved priority ticket
                  
                  Recommended next action:
                  Have customer success schedule a live onboarding session.` :

                  // Is low risk
                  `${user.name} is currently considered low risk.
                  
                  No significant warning signs detected.
                  
                  Recommended next action:
                  No immediate action needed.`
              },
            ],
          };
        },
      },
      {
        name: 'draft_customer_success_note',
        description: 'Drafts a customer success outreach note for the current account.',
        inputSchema: { type: 'object', properties: {} },
        execute: () => {
          const store = inject(UserStore);
          const user = store.currentUser();
          const isHighRisk = store.isHighRiskAccount();
      
          return {
            content: [
              {
                type: 'text',
                text: isHighRisk ? 
                  // Is high risk
                  `Hi ${user.name},
                  I noticed you may have run into a few issues recently, and I wanted to reach out personally to see if we can help.
                  
                  If you'd like, we can schedule a quick onboarding session to walk through the platform and help resolve any blockers.
                  
                  Thanks,
                  Customer Success Team` : 
                  
                  // Is low risk
                  `Hi ${user.name},
                  
                  Just wanted to check in and make sure everything is still going smoothly.
                  
                  Thanks for being a customer, and let us know if there’s anything we can help with.
                  
                  Thanks,
                  Customer Success Team`
              },
            ],
          };
        },
      }
    ]),
  ],
};