import { useState } from 'react'
import WorksModal from './WorksModal';


export default function WorksIndexList({ works }) {
    const [show, setShow] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        setCurrentIndex(prev => (prev + 1) % works.length);
    };

    const handlePrev = () => {
        setCurrentIndex(prev => (prev - 1 + works.length) % works.length);
    };

    return (
        <>
            <div className="worksIndex__inner">
                {
                    works.map((work, index) => {
                        return (
                            <article
                                className="worksIndex__item view-project"
                                data-work-id={work.id}
                                key={work.id}>
                                <header>
                                    <p>FILE_{String(index + 1).padStart(2, '0')}</p>
                                </header>
                                <div className="worksIndex__body">
                                    <div className="worksIndex__image">
                                        <img
                                            src={work.image.src}
                                            width={work.image.width}
                                            height={work.image.height}
                                            alt={work.title}
                                            loading="lazy" />
                                    </div>
                                    <div className="worksIndex__text">
                                        <p className="worksIndex__label">{String(index + 1).padStart(2, '0')} / {work.category}</p>
                                        <h3 className="worksIndex__name">{work.title}</h3>
                                        <p className="worksIndex__tech">{work.tech.map(item =>
                                            <span key={item}>{item}</span>
                                        )}</p>
                                    </div>
                                    <button
                                        className='worksIndex__button'
                                        type='button'
                                        onClick={() => {
                                            setShow(true)
                                            setCurrentIndex(index)
                                        }}>
                                        <span>&gt;_ VIEW PROJECT</span>
                                        <span>→</span>
                                    </button>
                                </div>
                            </article>
                        );
                    })
                }
            </div>
            <WorksModal
                works={works}
                state={show}
                setShow={setShow}
                clickedIndex={currentIndex}
                nextFunc={handleNext}
                prevFunc={handlePrev} />
        </>
    )
}
