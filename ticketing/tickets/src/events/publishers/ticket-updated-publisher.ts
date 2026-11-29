import { Publisher, Subjects, TicketUpdatedEvent } from '@noortix/common';

export class TicketUpdatedPublisher extends Publisher<TicketUpdatedEvent> {
  readonly subject = Subjects.TicketUpdated;
}
