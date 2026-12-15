import { useEffect, useId, useRef } from "react";

export default function WorksModal({ works, state, setShow, clickedIndex, nextFunc, prevFunc }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        if (state) {
            dialogRef.current?.showModal();
        } else {
            dialogRef.current?.close();
        }
    }, [state]);

    const titleId = useId();

    return (
        <dialog
            aria-labelledby={titleId}
            className="worksModal"
            ref={dialogRef}
            onClose={() => setShow(false)}>
            <article className="worksModal__inner" data-work-id={works[clickedIndex].id}>
                <div className="worksModal__header">
                    <button
                        type="button"
                        className="backButton"
                        onClick={() => setShow(false)}
                        aria-label="作品詳細を閉じる"
                    >
                        <span className="backButton__icon">
                            ←
                        </span>
                        <span>BACK</span>
                    </button>
                    <p className="worksModal__number">
                        <span>{String(clickedIndex + 1).padStart(2, '0')}</span>
                        <span>/{String(works.length).padStart(2, '0')}</span>
                    </p>
                </div>
                <div className="worksModal__body">
                    <div className="worksModal__img">
                        <img src={works[clickedIndex].image.src}
                            width={works[clickedIndex].image.width}
                            height={works[clickedIndex].image.height}
                            alt={works[clickedIndex].title}
                            loading="lazy" />
                    </div>
                    <div className="worksModal__textBox">
                        <hgroup className="worksModal__heading">
                            <p className="worksModal__label">{works[clickedIndex].category}</p>
                            <h3
                                id={titleId} className="worksModal__title">{works[clickedIndex].title}</h3>
                            <p className="worksModal__client">{works[clickedIndex].client}</p>
                        </hgroup>
                        <dl className="worksModal__detail">
                            <div>
                                <dt>role</dt>
                                <dd>{works[clickedIndex].role.join(' / ')}</dd>
                            </div>
                            <div>
                                <dt>year</dt>
                                <dd>{works[clickedIndex].year}</dd>
                            </div>
                            <div>
                                <dt>tech</dt>
                                <dd>{works[clickedIndex].tech.join(' / ')}</dd>
                            </div>
                        </dl>
                        <p className="worksModal__caption">{works[clickedIndex].description}</p>
                        {
                            works[clickedIndex].title !== '2026 PORTFOLIO' && (
                                <a href={works[clickedIndex].url} className="view-site" target="_blank">
                                    <span>view site</span>
                                    <span aria-hidden="true">↗</span>
                                </a>
                            )
                        }
                        {works[clickedIndex].repositoryUrl && (
                            <a
                                href={works[clickedIndex].repositoryUrl}
                                className="view-source"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span>VIEW SOURCE / GITHUB</span>
                                <span aria-hidden="true">↗</span>
                            </a>
                        )}
                    </div>
                </div>
                <div className="worksModal__nav" aria-label="作品の切り替え">
                    <button
                        className="worksModal__prev"
                        type="button"
                        onClick={prevFunc}>
                        PREV
                    </button>
                    <button
                        className="worksModal__next"
                        type="button"
                        onClick={nextFunc}>
                        NEXT
                    </button>
                </div>
            </article>
        </dialog>
    )
}