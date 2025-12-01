import React from "react";

import authorpicture from "../../images/author.jpg";

const About = () => (
  <section className="about">
    <img className="about__image" src={authorpicture} alt="author picture" />
    <div className="about__text">
      <h2 className="about__text-title">Sobre mim</h2>
      <p className="about__text-para">
        Sou um desenvolvedor front-end focado em transformar ideias em produtos digitais claros e agradaveis. Trago bagagem em informatica e educacao, o que me ajuda a traduzir demandas complexas em experiencias simples e acessiveis.
      </p>
      <p className="about__text-para">
        Gosto de trabalhar perto do usuario, validando solucoes rapidamente, iterando com dados e colaboracao. Valorizo codigo limpo, design consistente e comunicacao direta para manter o time alinhado e entregar valor continuo.
      </p>
    </div>
  </section>
);

export default About;
