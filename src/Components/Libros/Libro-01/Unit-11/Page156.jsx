import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../ModalExercises/ModalExercises";

export default function Page126() {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        sx={{
          width: "100%",
          height: "100%",
          paddingTop: "34px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            width: "542px",
            height: "225px",
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Box sx={{ width: "11%", height: "100%", paddingLeft: "20px" }}>
            <Box
              sx={{
                width: "495px",
                height: "279px",
                display: "flex",
                flexDirection: "column",
                marginTop: "14px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                  height: "55px",
                  width: "505px",
                }}
              >
                <span className="bold">4.</span> After Prepositions: Use object
                pronouns after prepositions when referring to people. For
                example, "This is between you and me."
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                  height: "55px",
                  width: "505px",
                  marginTop: "13px",
                }}
              >
                <span className="bold">5.</span> Not for Subjects: Do not
                confuse object pronouns with subject pronouns (I, you, he, she,
                it, we, they). Object pronouns are not used as the subject of a
                verb. For example, it's incorrect to say "Him went to the
                store."
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 400,
                  lineHeight: "14.63px",
                  height: "55px",
                  width: "505px",
                  marginTop: "13px",
                }}
              >
                <span className="bold">6.</span> Practice: Use exercises and
                real-life examples to practice identifying and replacing objects
                with the correct pronouns to enhance your understanding and
                usage.
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box
          sx={{
            width: "548px",
            height: "231px",
            borderRadius: "20px",
            bgcolor: "#4F8AE3",
            position: "absolute",
            top: "36px",
            left: "50px",
            zIndex: 0,
          }}
        ></Box>
      </Box>

      <Box sx={{ marginLeft: "40px" }}>
        <h3
          className="blueTitleWBG"
          style={{
            display: "inline-block",
            marginTop: "43px",
            padding: "8px 30px",
            width: "230px",
          }}
        >
          3.- Practice Exercises
        </h3>
        <Box sx={{ display: "flex", gap: "10px", width: "534px" }}>
          <ModalExercises />
          <p className="bold" style={{ fontSize: "12px" }}>
            Read each sentence and fill in the blank with the correct object
            pronoun based on the context provided. Choose from me, you, him,
            her, it, us, them.{" "}
          </p>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            marginBottom: "41px",
            height: "372px",
            width: "540px",
          }}
          style={{ marginTop: "31px" }}
        >
          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px" }}
          >
            <span className="bold">1.</span> John and I are working on a science
            project. Can you help ________ with this project?{" "}
          </Typography>

          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px" }}
          >
            <span className="bold">2.</span> My brother forgot his notebook at
            home. I will send the package to ________ tomorrow.{" "}
          </Typography>

          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px" }}
          >
            <span className="bold">3.</span> There are three new students in
            class today. The teacher is talking to ________.{" "}
          </Typography>

          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px" }}
          >
            <span className="bold">4.</span> My little sister admires our
            grandmother a lot. She always listens to ________.{" "}
          </Typography>

          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px" }}
          >
            <span className="bold">5.</span> Lucy and Mark went jogging this
            morning. They saw ________ at the park
          </Typography>

          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 400,
              height: "55px",
              marginBottom: "12px",
            }}
          >
            <span className="bold">6.</span> Your friend Sarah has been misled
            about the meeting time. Please tell ________ the truth.{" "}
          </Typography>

          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px" }}
          >
            <span className="bold">7.</span> There's a little mouse in the
            living room. The cat is chasing ________.{" "}
          </Typography>

          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px" }}
          >
            <span className="bold">8.</span> My friends' family just moved into
            a new house. We gave ________ our old toys.{" "}
          </Typography>

          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px" }}
          >
            <span className="bold">9.</span> Jack is my best friend in class. I
            want to sit next to ________.{" "}
          </Typography>

          <Typography
            sx={{ fontSize: "12px", fontWeight: 400, height: "55px" }}
          >
            <span className="bold">10.</span> Our team played really well, but
            the crowd was distracted. They didn't notice _______.{" "}
          </Typography>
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>111</Typography>
      </Box>
    </Stack>
  );
}
