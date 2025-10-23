import type { FC } from 'react';
import { motion } from 'motion/react';
import type { SectionProps } from '../../types/index';
import ImgEle from '../common/elements/ImgEle';
import TextEle from '../common/elements/TextEle';
import FormInput from '../common/elements/FormInput';
import {
  cn,
  getAnimation,
  getCommonElementClasses,
  submitForm,
} from '../../utils';

const SignUp3: FC<SectionProps> = ({ section }) => {
  const commonElementClasses = getCommonElementClasses();
  const { form, formAnimation, formClasses } = section.data;
  const formAni = getAnimation(formAnimation);
  const animation = getAnimation(section.animation);
  const SectionComponent = formAni.enabled ? motion.section : 'section';
  const AnimatedDiv = formAni.enabled ? motion.div : 'div';

  return (
    <SectionComponent
      {...animation.details}
      id={section.id}
      className="relative"
    >
      <div className="flex min-h-screen w-full items-center justify-center">
        <div
          className={cn(
            'mx-auto my-4 flex w-full overflow-hidden',
            section.containerClasses
          )}
        >
          <div className="w-full p-10">
            <h1>
              <TextEle
                type="title"
                content={section.data.title}
                classes={cn(
                  'text-center',
                  commonElementClasses.h2,
                  commonElementClasses.headingHighlighted,
                  section.data.titleClasses
                )}
                animation={section.data.titleAnimation}
              />
            </h1>
            <TextEle
              type="label"
              content={section.data.label}
              classes={cn(
                'my-4 text-center',
                commonElementClasses.label,
                section.data.labelClasses
              )}
              animation={section.data.labelAnimation}
            />

            <div className="my-6 grid grid-cols-1 gap-2 md:grid-cols-2">
              {section.data.items.map((item, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border p-2 text-sm transition-colors duration-300',
                    section.data.itemsClasses
                  )}
                >
                  <ImgEle
                    img={item.img}
                    containerClasses="size-6"
                    imgClasses={cn('h-full w-full', item.imgClasses)}
                    imgBackgrounds={item.imgBackgrounds}
                    animation={item.imgAnimation}
                  />
                  <TextEle
                    type="label"
                    content={item.label}
                    classes={cn(commonElementClasses.label, item.labelClasses)}
                    animation={item.labelAnimation}
                  />
                </div>
              ))}
            </div>

            <div className="mb-6 flex items-center gap-2">
              <div className="h-px flex-grow bg-[var(--foreground)]/50" />
            </div>

            <AnimatedDiv {...formAni.details} className="relative w-full">
              <form
                className={formClasses}
                action={form.action}
                method={form.method}
                onSubmit={(e) => submitForm(e, form)}
              >
                {form.items.map((item, idx) => (
                  <FormInput
                    key={idx}
                    idx={idx}
                    model={item.input}
                    inputContainerClasses={cn(
                      'flex w-full flex-col gap-1 p-1',
                      commonElementClasses.inputContainer,
                      form.itemsContainerClasses,
                      item.input.width,
                      item.containerClasses
                    )}
                    inputLabelClasses={cn(
                      'text-sm font-semibold',
                      commonElementClasses.inputLabel,
                      form.itemsLabelClasses,
                      item.labelClasses
                    )}
                    inputClasses={
                      ['submit', 'reset'].includes(item.input.type)
                        ? cn(
                            'inline-block',
                            commonElementClasses.button,
                            form.itemsInputClasses,
                            item.inputClasses
                          )
                        : cn(
                            commonElementClasses.input,
                            form.itemsInputClasses,
                            item.inputClasses
                          )
                    }
                    animation={item.inputAnimation}
                  />
                ))}
              </form>
            </AnimatedDiv>

            <TextEle
              type="text"
              content={section.data.text}
              classes={cn(
                'text-center',
                commonElementClasses.text,
                'my-0',
                section.data.textClasses
              )}
              animation={section.data.textAnimation}
            />
          </div>
        </div>
      </div>
    </SectionComponent>
  );
};

export default SignUp3;
