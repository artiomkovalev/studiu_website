import { Text, Title } from "@/shared/ui/Typography";
import { FC } from "react";
import news from "./news";
import NewsCard from "./components/NewsCard";
import Button from "@/shared/ui/Button";

const News: FC<{}> = () => {

  return (
    <section id="news" className="flex flex-1 gap-8 flex-col w-dvw mx-auto mt-12 sm:mt-24 px-3 2xl:px-0 max-w-primary">
      <div className="flex flex-wrap gap-5 2xl:gap-10">
        <div className="flex flex-col gap-5 w-full 2xl:w-175 2xl:max-w-175">
          <Title>Наши новости</Title>
          <Text>Здесь вы можете найти наши новости, а также информацию о том, какой корм обожает Тимоша по субботам</Text>
        </div>
        {news
          .sort((a, b) => b.created.getTime() - a.created.getTime())
          .map(newsItem => <NewsCard {...newsItem} key={newsItem.id} />)
        }
      </div>
      <Button variant="black" size="full">
        <Text level={4}>Смотреть все</Text>
      </Button>
    </section>
  );

};

export default News;
