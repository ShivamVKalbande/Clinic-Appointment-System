import React from 'react';
import Card from '../components/Card';

const FirstPage = () => (
  <div className="page">
    <h2>First Page</h2>
    <Card
      title="Sample Card"
      subtitle="lorem ipsum dolor sit amet, consectetur adipiscing elit"
      content={`"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."`}
    />
  </div>
);

export default FirstPage;
