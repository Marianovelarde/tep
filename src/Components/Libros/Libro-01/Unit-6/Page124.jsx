import { Box, Stack, Typography } from "@mui/material";
import imagen1 from "../../../../assets/imgBookPages/page124_1.jpeg";
import imagen2 from "../../../../assets/imgBookPages/page124_2.jpeg";
import imagen3 from "../../../../assets/imgBookPages/page124_3.jpeg";
import imagen4 from "../../../../assets/imgBookPages/page124_4.jpeg";
import imagen5 from "../../../../assets/imgBookPages/page124_5.jpeg";

export default function Page124() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3
          className="blueTitleWBG"
          style={{
            display: "inline-block",
            padding: "10px 30px",
            marginTop: "40px",
          }}
        >
          2.- Grammar Exercise: Present Simple
        </h3>

        <p>
          The present simple tense is often used to describe routine actions and
          facts, making it perfect for talking about jobs and work.
        </p>

        <Box
          sx={{
            backgroundColor: "#D9E8FF",
            marginTop: "20px",
            padding: "10px",
            position: "relative",
          }}
        >
          <svg
            style={{ position: "absolute", top: -20, right: 10 }}
            width="28"
            height="54"
            viewBox="0 0 28 54"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.84215 47.1014C-0.573356 37.0356 -0.259413 13.8823 5.1561 3.81656C7.84423 -1.20652 15.4573 -0.951444 19.0677 2.85511C22.5603 6.91674 21.9128 12.862 21.5988 17.7478C20.5393 24.5956 22.0305 34.8772 14.9668 38.7034C7.079 39.9396 6.49035 30.8156 7.11824 25.1647C7.7265 22.0645 6.45111 10.5663 9.57091 9.91882C10.5324 9.89919 11.278 10.8803 11.0033 11.8025C11.2584 16.6882 6.49035 36.7805 14.3585 35.7798C18.7341 32.1891 20.4412 9.87957 17.2036 5.28816C14.437 1.8348 8.2759 2.34495 6.88278 6.83826C3.46865 17.2965 0.859007 41.9213 11.121 49.456C24.3066 53.3214 23.2078 30.227 24.1889 22.0645C24.1692 20.1416 27.1909 20.1219 27.1713 22.0645C26.0725 32.1106 27.3479 52.0067 13.7699 53.0271C9.86524 53.1644 6.76505 50.2801 4.84215 47.1014Z"
              fill="#2E3F7C"
            />
          </svg>

          <p className="bold">Structure:</p>
          <p style={{ marginTop: "20px" }}>
            <span className="bold">• Affirmative Form: </span>Subject + base
            form of the verb (for 'I', 'you', 'we', 'they') / Subject + base
            form of the verb + 's' or 'es' (for 'he', 'she', 'it').
          </p>
          <Box sx={{ margin: "15px 0 15px 30px" }}>
            <p className="bold">• Example: </p>
            <p>• I work in an office. </p>
            <p>• She teaches at a school.</p>
          </Box>
          <p style={{ marginTop: "30px" }}>
            <span className="bold">Negative Form: </span>Subject + do/does not +
            base form of the verb.
          </p>
          <Box sx={{ margin: "15px 0 15px 30px" }}>
            <p className="bold">• Example: </p>
            <p>• I do not (don't) work on weekends.</p>
            <p>• He does not (doesn't) cook in a restaurant.</p>
          </Box>
          <p style={{ marginTop: "30px" }}>
            <span className="bold">Question Form: </span>Do/Does + subject +
            base form of the verb?
          </p>

          <Box sx={{ margin: "15px 0 15px 30px" }}>
            <p className="bold">• Example: </p>
            <p>• Do you work in a shop?.</p>
            <p>• Does she work as a nurse?</p>
          </Box>
        </Box>

        <h3
          className="blueTitleWBG"
          style={{
            display: "inline-block",
            padding: "10px 30px",
            marginTop: "20px",
          }}
        >
          3.- Common Jobs Vocabulary:
        </h3>

        <Box style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <p>
            • Jobs: Teacher, doctor, nurse, chef, waiter, driver, shop
            assistant, office worker.
          </p>
          <p>• Places of work: School, hospital, restaurant, office, shop. </p>
          <p>• Work actions: Teach, heal, serve, drive, sell, manage, write</p>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr",
            marginTop: "20px",
          }}
        >
          <img
            src={imagen1}
            alt=""
            style={{
              border: "6px solid #fff",
              borderRadius: "100px",
              width: "100%",
              height: "120px",
              objectFit: "cover",
            }}
          />
          <img
            src={imagen2}
            alt=""
            style={{
              border: "6px solid #fff",
              borderRadius: "100px",
              width: "100%",
              height: "120px",
              objectFit: "cover",
            }}
          />
          <img
            src={imagen3}
            alt=""
            style={{
              border: "6px solid #fff",
              borderRadius: "100px",
              width: "100%",
              height: "120px",
              objectFit: "cover",
            }}
          />
          <img
            src={imagen4}
            alt=""
            style={{
              border: "6px solid #fff",
              borderRadius: "100px",
              width: "100%",
              height: "120px",
              objectFit: "cover",
            }}
          />
          <img
            src={imagen5}
            alt=""
            style={{
              border: "6px solid #fff",
              borderRadius: "100px",
              width: "100%",
              height: "120px",
              objectFit: "cover",
            }}
          />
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>62</Typography>
      </Box>
    </Stack>
  );
}
