import { Title } from "@/shared/ui/Typography";
import { FC } from "react";
import partners from "./partners";
import Image from "next/image";
import contacts from "./contacts";
import Contact from "./components/Contact";

const Additional: FC<{}> = () => {

  return (
    <section id="additional" className="bg-black flex flex-1 gap-8 flex-col w-dvw mx-auto px-3 2xl:px-0 py-20 pb-16 bg-linear-180 from-black to-blue-primary">
      <div className="flex flex-col mx-auto max-w-full sm:max-w-primary gap-8">
        <Title level={1} className="sm:!text-7xl text-white text-center">Наши партнёры</Title>
        <div className="flex py-10">
          <div className="flex gap-3 w-dvw overflow-x-auto h-max sm:justify-center">
            {partners.map((partner, index) => (
              <Image
                width={80}
                height={80}
                src={partner}
                key={index}
                alt="partner logo"
              />
            ))}
          </div>
        </div>
        <Title id="contacts" level={1} className="sm:!text-7xl text-white text-center">Контакты</Title>
        <div className="flex flex-col lg:flex-row justify-between max-w-primary gap-4">
          {contacts.map(contact => <Contact {...contact} key={contact.name} />)}
        </div>
      </div>
    </section>
  );

};

export default Additional;
