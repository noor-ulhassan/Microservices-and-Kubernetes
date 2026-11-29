import { Publisher, Subjects, TicketCreatedEvent } from '@noortix/common';

export class TicketCreatedPublisher extends Publisher<TicketCreatedEvent> {
  readonly subject = Subjects.TicketCreated;
}
