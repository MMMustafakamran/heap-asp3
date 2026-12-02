// human in the loop : ticket approval start
/**
 * "Handle an interrupt from the store", verbatim.
 * https://docs.copilotkit.ai/angular/agent-spec/human-in-the-loop/headless
 *
 * Verbatim, agent id "ticketing" included. CHANGED: no page registers a "ticketing" agent or shows a
 * backend that emits an interrupt; frontend/server.ts maps "ticketing" to the LangGraph page's Agent Spec agent
 * (backend/main.py, 8371/langgraph/; Agent Spec emits no interrupts).
 */

import { Component } from '@angular/core';
import { injectAgentStore } from '@copilotkit/angular';

@Component({
  selector: 'app-ticket-approval',
  template: `
    @let interrupts = store().interruptController;

    @if (interrupts.hasInterrupt()) {
      <section>
        <p>{{ interrupts.interrupt()?.message }}</p>
        <button type="button" (click)="interrupts.resolve({ approved: true })">
          Approve
        </button>
        <button type="button" (click)="interrupts.cancel()">Reject</button>
      </section>
    }
  `,
})
export class TicketApprovalComponent {
  protected readonly store = injectAgentStore('ticketing');
}
// human in the loop : ticket approval end
