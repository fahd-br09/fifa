import React from "react";
import PropTypes from "prop-types";
import { Card, Badge } from "react-bootstrap";

// Inline styles (as requested)
const cardStyle = {
  background:
    "linear-gradient(145deg, rgba(24,29,49,0.95) 0%, rgba(13,17,30,0.95) 100%)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 18,
  color: "#f5f7fb",
  boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
};

const imgStyle = {
  objectFit: "cover",
  height: 260,
  borderTopLeftRadius: 18,
  borderTopRightRadius: 18,
  borderBottom: "1px solid rgba(255,255,255,0.08)",
};

const rowStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 8,
  marginTop: 8,
};

function Player({ name, team, nationality, jerseyNumber, age, imageUrl }) {
  return (
    <Card style={cardStyle} className="h-100 overflow-hidden">
      <div style={{ position: "relative" }}>
        <Card.Img variant="top" src={imageUrl} alt={name} style={imgStyle} />
        <Badge
          bg="warning"
          text="dark"
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            borderRadius: 12,
            padding: "6px 10px",
            fontWeight: 700,
            letterSpacing: 0.5,
          }}
        >
          #{jerseyNumber}
        </Badge>
      </div>

      <Card.Body>
        <Card.Title style={{ fontWeight: 800, marginBottom: 6 }}>{name}</Card.Title>
        <Card.Subtitle style={{ opacity: 0.9 }}>{team}</Card.Subtitle>

        <div style={rowStyle}>
          <div>
            <small style={{ opacity: 0.7 }}>Nationality</small>
            <div>{nationality}</div>
          </div>
          <div>
            <small style={{ opacity: 0.7 }}>Age</small>
            <div>{age}</div>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

// Default props (as required)
Player.defaultProps = {
  name: "Unknown Player",
  team: "Free Agent",
  nationality: "N/A",
  jerseyNumber: 0,
  age: 18,
  imageUrl:
    "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png",
};

// Props verification
Player.propTypes = {
  name: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  jerseyNumber: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  age: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  imageUrl: PropTypes.string,
};

export default Player;
