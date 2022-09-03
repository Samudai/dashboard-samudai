import React from 'react';
import clsx from 'clsx';
import Block from 'components/Block/Block';
import DiscussionsList from 'components/DiscussionsList/DiscussionsList';
import Header from 'components/Header/Header';
import Button from 'ui/@buttons/Button/Button';
import RouteHeader from 'ui/RouteHeader/RouteHeader';
import PlusIcon from 'ui/SVG/PlusIcon';
import data from './data';
import './Discussions.scss';
import ChartIcons from 'ui/SVG/chart';

const Discussions: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = React.useState<null | string>(null);

  const countPosts = data.reduce((sum, project) => sum + project.list.length, 0);

  const handleClickTopic = (topic: string | null) => {
    if (topic !== selectedTopic) {
      setSelectedTopic(topic);
    }
  };

  return (
    <div className="page-discussions">
      <Header title="DAO Name" />
      <div className="container page-discussions__container">
        <RouteHeader className="page-discussions__header" title="Dicussions">
          <div className="page-discussions__header-posts">
            <ChartIcons.Increase />
            <span>{countPosts} Posts</span>
          </div>
          <Button className="page-discussions__header-btn">
            <PlusIcon />
            <span>Create New</span>
          </Button>
        </RouteHeader>
        <div className="page-discussions__content">
          <div className="page-discussions__content-left">
            <DiscussionsList selected={selectedTopic} list={data} />
          </div>
          <div className="page-discussions__content-right">
            <Block className="page-discussions-description">
              <Block.Header className="page-discussions-description__header">
                <Block.Title>Description</Block.Title>
              </Block.Header>
              <Block.Scrollable className="page-discussions-description__content">
                <p className="page-discussions-description__text">
                  Welcome to discussions. Here you can discuss various topics. I live in
                  any area that drives experience — whether it’s initial exploration,
                  critically refining user flows and functionality, or polishing the
                  visuals. I help businesses develop their product and iterate quickly to
                  deliver meaningful, successful results.
                </p>
              </Block.Scrollable>
            </Block>

            <Block className="page-discussions-topics">
              <Block.Header className="page-discussions-topics__header">
                <Block.Title>Topics</Block.Title>
              </Block.Header>
              <Block.Scrollable className="page-discussions-topics__content">
                <ul className="page-discussions-topics__list">
                  <li
                    className={clsx(
                      'page-discussions-topics__item',
                      selectedTopic === null && '--active'
                    )}
                    onClick={() => handleClickTopic(null)}
                  >
                    All Projects
                  </li>
                  {data.map((project) => (
                    <li
                      key={project.id}
                      className={clsx(
                        'page-discussions-topics__item',
                        selectedTopic === project.topic && '--active'
                      )}
                      onClick={() => handleClickTopic(project.topic)}
                    >
                      {project.topic}
                    </li>
                  ))}
                </ul>
              </Block.Scrollable>
            </Block>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Discussions;
