import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Player from "./Player";
import players from "../players";

function PlayersList() {
  return (
    <Container>
      <Row xs={1} sm={2} md={2} lg={3} xl={4} className="g-4">
        {players.map((p, idx) => (
          // Spread operator to pass all attributes as props
          <Col key={idx}>
            <Player {...p} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;
