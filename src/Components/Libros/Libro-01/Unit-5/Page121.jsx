import { Box, Stack, Typography } from "@mui/material";
import imagen1 from "../../../../assets/imgBookPages/page121_1.png";

export default function Page121() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: "1px solid #CCC",
        position: "relative",
        fontSize: ".8rem",
        overflow: "hidden",
      }}
    >
      <Box className="bookContainer">
        <Box className="blueTitleWBG" style={{ marginTop: "20px" }}>
          <h3
            style={{
              textAlign: "center",
              marginBottom: "5px",
              marginTop: "0px",
            }}
          >
            REAL-LIFE ENGLISH
          </h3>
          <p
            style={{
              color: "#000",
              textAlign: "center",
              fontSize: ".8rem",
              textTransform: "initial",
            }}
          >
            Talking About accommodation
          </p>
        </Box>

        <h3
          className="blueTitleWithoutBG"
          style={{ textAlign: "center", marginBottom: "10px" }}
        >
          1.- Vocabulary: at the hotel
        </h3>

        <div
          style={{ overflow: "hidden", height: "180px", position: "relative" }}
        >
          <img
            src={imagen1}
            alt=""
            style={{
              width: "100%",
              position: "absolute",
              top: "-60px", // Ajuste en píxeles para mover hacia abajo
              objectFit: "cover",
            }}
          />
        </div>

        <Box
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
            marginTop: "20px",
            fontWeight: "500",
          }}
        >
          <Box
            style={{
              backgroundColor: "#FFEAB5",
              borderRadius: "20px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <p>
              <span className="bold">1. </span>Hotel - A place where people stay
              when they are traveling.
            </p>
            <p>
              <span className="bold">2. </span>Room - A space in a hotel where
              guests sleep.
            </p>
            <p>
              <span className="bold">3. </span>Bed - What you sleep on in a
              hotel room.
            </p>
            <p>
              <span className="bold">4. </span>Key - Used to open the door of
              your hotel room.
            </p>
            <p>
              <span className="bold">5. </span>Reception - The place where
              guests check in and out of the hotel.
            </p>
            <p>
              <span className="bold">6. </span>Receptionist - The person who
              works at the reception.
            </p>
            <p>
              <span className="bold">7. </span>Lobby - The entrance area of a
              hotel.
            </p>
            <p>
              <span className="bold">8. </span>Reservation - Booking a room in
              advance.
            </p>
            <p>
              <span className="bold">9. </span>Guest - A person staying at the
              hotel.
            </p>
            <p>
              <span className="bold">10. </span>Elevator - A machine that takes
              guests to different floors.
            </p>
          </Box>

          <Box
            style={{
              backgroundColor: "#FFEAB5",
              borderRadius: "20px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <p>
              <span className="bold">7. </span>Lobby - The entrance area of a
              hotel.
            </p>
            <p>
              <span className="bold">8. </span>Reservation - Booking a room in
              advance.
            </p>
            <p>
              <span className="bold">9. </span>Guest - A person staying at the
              hotel.
            </p>
            <p>
              <span className="bold">10. </span>Elevator - A machine that takes
              guests to different floors.
            </p>
            <p>
              <span className="bold">11. </span>Bellhop - A person who helps
              quests with their luggage.
            </p>
            <p>
              <span className="bold">12. </span>Breakfast - The first meal of
              the day, often provided by the hotel.
            </p>
            <p>
              <span className="bold">13. </span>Check-in - When you arrive and
              register at the hotel.
            </p>
            <p>
              <span className="bold">14. </span>Check-out - When you leave the
              hotel and return the room key
            </p>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          position: "absolute",
          bottom: "9px",
          height: "15px",
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>58</Typography>
      </Box>
    </Stack>
  );
}
