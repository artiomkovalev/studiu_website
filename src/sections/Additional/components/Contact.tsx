import { FC } from "react";
import { ContactProps } from "../contacts";
import Image from "next/image";
import { Text, Title } from "@/shared/ui/Typography";

type Props = ContactProps;

const Contact: FC<Props> = (props) => {

  return (
    <div className="flex flex-col gap-4 max-w-[clamp(12.5rem, 5vw, 18rem)] items-center">
      <Image
        src={props.avatarUrl}
        alt="contact avatar"
        width={360}
        height={360}
        className="rounded-full mx-auto max-w-[18rem]"
      />
      <Title level={3} className="text-white text-center max-w-[18rem]">{props.name}</Title>
      <Text className="text-white/70 text-center max-w-[18rem]">{props.role}</Text>
    </div>
  );

};

export default Contact;
