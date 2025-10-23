import { FC, useState } from 'react';
import ImgEle from '../common/elements/ImgEle';
import TextEle from '../common/elements/TextEle';
import { SectionProps } from '../../types/index';
import SectionWrapper from '../common/SectionWrapper';
import { cn, getCommonElementClasses } from '../../utils';

const ElevatrContent: FC<SectionProps> = ({ section }) => {
  const commonElementClasses = getCommonElementClasses();
  const [selectedItemIndex, setSelectedItemIndex] = useState(0);

  return (
    <SectionWrapper section={section} containerClasses="text-center">
      <h2>
        <TextEle
          type="title"
          content={section.data.title}
          classes={cn(
            commonElementClasses.h2,
            commonElementClasses.headingHighlighted,
            section.data.titleClasses
          )}
          animation={section.data.titleAnimation}
        />
      </h2>
      <TextEle
        type="text"
        content={section.data.text}
        classes={cn(
          'mx-auto max-w-5xl',
          commonElementClasses.text,
          section.data.textClasses
        )}
        animation={section.data.textAnimation}
      />

      <div className="w-full text-left transition-all duration-300 md:mt-16 md:grid-cols-2">
        <div className="mb-8 w-full px-4 md:text-center">
          <hr className="via-primary-500 my-2 h-px border-t-0 bg-transparent bg-gradient-to-r from-transparent to-transparent" />
          {(section.data.items || []).map((item, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedItemIndex(idx)}
              className={cn(
                'mx-1 my-1 cursor-pointer rounded-sm border border-transparent bg-transparent px-2 py-1 font-semibold transition md:mx-4',
                commonElementClasses.h5,
                commonElementClasses.headingHighlighted,
                selectedItemIndex === idx
                  ? 'bg-secondary-600 text-secondary-100'
                  : 'hover:border-secondary-400'
              )}
            >
              {item.label}
            </button>
          ))}
          <hr className="via-primary-500 my-2 h-px border-t-0 bg-transparent bg-gradient-to-r from-transparent to-transparent" />
        </div>

        {section.data.items[selectedItemIndex] && (
          <div className="mb-8 flex w-full flex-col gap-4 overflow-hidden md:h-[500px] md:flex-row md:items-center">
            <div className="w-full">
              <h3>
                <TextEle
                  type="title"
                  content={section.data.items[selectedItemIndex].title}
                  classes={cn(
                    commonElementClasses.h3,
                    commonElementClasses.headingHighlighted,
                    section.data.items[selectedItemIndex].titleClasses
                  )}
                  animation={
                    section.data.items[selectedItemIndex].titleAnimation
                  }
                />
              </h3>
              <TextEle
                type="text"
                content={section.data.items[selectedItemIndex].text}
                classes={cn(
                  commonElementClasses.text,
                  section.data.items[selectedItemIndex].textClasses
                )}
                animation={section.data.items[selectedItemIndex].textAnimation}
              />
            </div>
            <ImgEle
              img={section.data.items[selectedItemIndex].img}
              containerClasses="size-full flex items-center justify-center"
              imgClasses={cn(
                'mx-auto h-auto w-full',
                section.data.imgsClasses,
                section.data.items[selectedItemIndex].imgClasses
              )}
              imgBackgrounds={
                section.data.items[selectedItemIndex].imgBackgrounds
              }
              animation={section.data.items[selectedItemIndex].imgAnimation}
            />
          </div>
        )}
      </div>
    </SectionWrapper>
  );
};

export default ElevatrContent;
