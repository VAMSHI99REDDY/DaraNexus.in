import React from 'react';
import { Layout } from './Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Careers } from './pages/Careers';
import { Contact } from './pages/Contact';

export default function App() {
  return (
    <>
      {/* Render the main website directly now that the intro video is removed */}
      <Layout>
        <Home />
        <About />
        <Services />
        <Careers />
        <Contact />
      </Layout>
    </>
  );
}