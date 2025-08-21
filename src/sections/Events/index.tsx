import { FC } from "react";
import events from "./events";
import EventCard from "./components/EventCard";
import Button from "@/shared/ui/Button";
import { Text } from "@/shared/ui/Typography";

const Events: FC<{}> = () => {

  return (
    <section id="events" className="bg-black flex flex-1 gap-8 flex-col w-dvw mx-auto mt-12 sm:mt-24 px-3 2xl:px-0 pt-20">
      <div className="flex flex-col mx-auto max-w-primary gap-8">
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-5">
          {events.map(event => <EventCard {...event} key={event.id} />)}
        </div>
        <Button variant="white" size="full">
          <Text level={4}>Все мероприятия</Text>
        </Button>
      </div>
    </section>
  );

};

export default Events;
