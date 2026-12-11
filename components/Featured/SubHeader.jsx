import React from 'react'

const SERVICES = [
  {
    title: 'Designing Digital Experiences\nBuilding Them Into Reality.',
    body: 'Balanced positioning for UI/UX and development.',
  },
  {
    title: 'From Ideas to\nIntuitive Experiences.',
    body: 'Creative, minimal and professional.',
  },
  {
    title: 'Designing Interfaces.\nDeveloping Possibilities.',
    body: 'Strong designer + developer identity.',
  },
  {
    title: 'Where Creativity\nMeets Technology.',
    body: 'Modern, bold and technology-focused.',
  },
];

const SubHeader = () => {
  return (
    <div className='w-full flex flex-col items-start text-left px-4 md:px-0'>
      <div className='w-full text-base md:text-lg lg:text-xl flex flex-col gap-3 md:gap-4 leading-relaxed text-left'>
        <p>
          Hi, I&apos;m Aravind Baswaraj, a UI/UX Designer and Front-End Web Developer.
        </p>
        <p>
          I design user-centred interfaces, from research and wireframes to high-fidelity prototypes, and build responsive websites with HTML, CSS, JavaScript, React and Bootstrap.
        </p>
      </div>

      <div className='about-inline-services w-full mt-8 md:mt-12 h-auto'>
        <div className='about-inline-services__head'>
          <span className='about-inline-services__label'>CORE EXPERTISE</span>
        </div>
        <div className='about-inline-services__grid'>
          {SERVICES.map((service) => (
            <article key={service.title} className='about-inline-services__item'>
              <h4>{service.title.split('\n').map((line, i) => (<span key={i}>{line}{i < service.title.split('\n').length - 1 && <br />}</span>))}</h4>
              <p>{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SubHeader
