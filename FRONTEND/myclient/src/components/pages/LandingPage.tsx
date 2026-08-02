import React from 'react'
import { Navigate } from 'react-router-dom';
import { styled } from 'styled-components'
import { useNavigate } from 'react-router-dom';


const Page = styled.div`
  width: min(42rem, 92%);
  min-height: 70vh;
  margin: 2rem auto;
  padding: 2.5rem;

  background: #fcfbf8;
  color: #222;

  border: 1px solid #d7d3ce;
  border-radius: 4px;

  position: relative;
  overflow: hidden;

  box-shadow:
    0 4px 10px rgba(0,0,0,.08),
    0 15px 35px rgba(0,0,0,.15);

  /* subtle paper texture */
  background-image:
    linear-gradient(
      rgba(255,255,255,.25),
      rgba(255,255,255,.25)
    ),
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 24px,
      rgba(0,0,0,.015) 25px
    );

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;

    background:
      radial-gradient(circle at top left,
        rgba(255,255,255,.6),
        transparent 35%);
  }

  /* folded corner */
  &::after {
    content: "";
    position: absolute;
    right: 0;
    bottom: 0;

    width: 60px;
    height: 60px;

    background:
      linear-gradient(
        135deg,
        transparent 50%,
        #ddd8d2 51%
      );

    box-shadow:
      -3px -3px 6px rgba(0,0,0,.12);
  }
`;

export default function LandingPage() {
  const navigate = useNavigate()
  return (
    <Page>
      <h1>Document Title</h1>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
      </p>
      <button className="btn absolute top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2" onClick={() => navigate('/login')}>Get Started</button>
    </Page>
  );
}