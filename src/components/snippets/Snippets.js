import React from 'react';
import { snippetsData } from '../../data/data';
// import TiltController from '../../utils/tilt';
// import { useIntersectionObserver } from '../../utils/hooks';

const Snippet = ({ snippet }) => {
  const { title, description, embed, height } = snippet;

  return (
    <div className='Snippet'>
      <div className='Snippet__info'>
        <h3 className='Snippet__info__title'>
          {title}
        </h3>
        <p className='Snippet__info__description'>{description}</p>
        <iframe
          className='Snippet__info__embed'
          src={embed}
          title={title}
          height={height}
          loading='eager'
          allowFullScreen
          style={{ width: '100%', border: 0 }}
        />
      </div>
    </div>
  );
};

function Snippets() {
  return (
    <section className='Snippets' id='Snippets'>
      <div className='container'>
        <h2 className='Snippets__title'>Snippets</h2>
        <div className='Snippets__content'>
          {snippetsData.map((snippet) => (
            <Snippet snippet={snippet} key={snippet.id} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Snippets;
