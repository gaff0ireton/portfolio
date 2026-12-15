import { useState } from "react";
import WorksModal from "./WorksModal";

export default function Works({ works }) {
    const [show, setShow] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        setCurrentIndex(prev => (prev + 1) % works.length);
    };

    const handlePrev = () => {
        setCurrentIndex(prev => (prev - 1 + works.length) % works.length);
    };

    return (
        <div className="works__box">
            {
                works.map((work, index, array) => {
                    return (
                        <article className="worksCard" key={work.id}>
                            <span className="corner corner--tl" />
                            <span className="corner corner--tr" />
                            <span className="corner corner--bl" />
                            <span className="corner corner--br" />

                            <p className="worksCard__number">
                                <span>{String(index + 1).padStart(2, '0')}</span>
                                <span>/{String(array.length).padStart(2, '0')}</span>
                            </p>

                            <div className="worksCard__image">
                                <img
                                    src={work.image.src}
                                    width={work.image.width}
                                    height={work.image.height}
                                    alt={work.title}
                                    loading="lazy" />
                            </div>

                            <div className="worksCard__content">
                                <hgroup className="worksCard__heading">
                                    <p className="worksCard__label">{work.category}</p>
                                    <h3 className="worksCard__title">{work.title}</h3>
                                    <p className="worksCard__client">{work.client}</p>
                                </hgroup>
                                <dl className="worksCard__detail">
                                    <div>
                                        <dt>role</dt>
                                        <dd>{work.role.join(' / ')}</dd>
                                    </div>
                                    <div>
                                        <dt>year</dt>
                                        <dd>{work.year}</dd>
                                    </div>
                                    <div>
                                        <dt>tech</dt>
                                        <dd>{work.tech.join(' / ')}</dd>
                                    </div>
                                </dl>
                                <p className="worksCard__caption">{work.description}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setShow(true)
                                    setCurrentIndex(index)
                                }}
                                className="worksCard__button" data-work-id={work.id}>
                                <span>view project</span>
                                <span>→</span>
                            </button>
                        </article>
                    );
                })
            }
            <WorksModal
                works={works}
                state={show}
                setShow={setShow}
                clickedIndex={currentIndex}
                nextFunc={handleNext}
                prevFunc={handlePrev} />
        </div>
    )
}
