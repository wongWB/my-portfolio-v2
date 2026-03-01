//import React from 'react';
import Card from 'react-bootstrap/Card';

// Component names should be PascalCase
function Cards({ cardTitle, cardText }: { cardTitle: string; cardText: string }) {
  return (
    <Card className="my-card" style={{ width: '18rem' }}>
      <Card.Body>
        <Card.Title>{cardTitle}</Card.Title>
        <Card.Text>
          {cardText}
        </Card.Text>
        
      </Card.Body>
    </Card>
  );
}

export default Cards;