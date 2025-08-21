import { EventDTO } from "@/shared/dto"
import { Caption, Title } from "@/shared/ui/Typography";
import Image from "next/image";
import { FC } from "react";

type Props = EventDTO;

const EventCard: FC<Props> = (props) => {

  return (
    <div className="rounded-3xl bg-white overflow-hidden max-w-110 relative">
      <Image
        src={props.coverUrl}
        width={460}
        height={220}
        className="object-cover w-full z-10 h-55"
        alt="event cover"
      />
      <div
        className="absolute top-0 left-0 right-0 bottom-20"
        style={{ backgroundImage: `linear-gradient(135deg, ${props.fillColor}, rgba(0 0 0 / 0.4), rgba(0 0 0 / 0))` }}
      />
      <Title level={4} className="absolute top-3 left-3 text-white z-20">{props.title}</Title>
      <div
        className="rounded-2xl text-center px-4 py-2 absolute bottom-23 left-3 z-20"
        style={{ backgroundColor: props.fillColor }}
      >
        <Caption level={2} className="text-white">Как это было</Caption>
      </div>
      <div className="p-3 min-h-20">
        <Caption level={2}>{props.caption}</Caption>
      </div>
    </div>
  );

};

export default EventCard;
