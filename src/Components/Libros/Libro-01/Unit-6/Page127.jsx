import { Box, Modal, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page126_1.png";

export default function Page127() {
  return (
    <Stack className="pageForm">
      <Box className="bookContainer">
        <h3 className="blueTitleWBG">
          7.- Writing Exercise: Simple Job Description
        </h3>

        <Box
          sx={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            marginBottom: "40px",
          }}
        >
          <ModalExercises />
          <p>• Write a description of a chef's job.</p>
        </Box>

        <h3 className="blueTitleWBG">8.- Speaking Activity: Talk About Jobs</h3>

        <p style={{ margin: "30px 0" }}>
          Discuss different jobs and their duties
        </p>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
          }}
        >
          <Box
            sx={{
              backgroundColor: "#D9E8FF",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <p className="bold">1. Teacher</p>
            <Box
              sx={{
                marginLeft: "10px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                marginTop: "10px",
              }}
            >
              <p>
                • Duties: Teaching students, preparing lessons, grading tests.
              </p>
              <p>• Skills: Patience, communication, organization.</p>
              <p>• Importance: Educating and guiding the next generation.</p>
            </Box>

            <p className="bold" style={{ marginTop: "30px" }}>
              2. Doctor
            </p>

            <Box
              sx={{
                marginLeft: "10px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                marginTop: "10px",
              }}
            >
              <p>
                • Duties: Diagnosing illnesses, treating patients, prescribing
                medicine.
              </p>
              <p>• Skills: Medical knowledge, empathy, problem-solving.</p>
              <p>• Importance: Taking care of people's health.</p>
            </Box>

            <p className="bold" style={{ marginTop: "30px" }}>
              3. Chef
            </p>
            <Box
              sx={{
                marginLeft: "10px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                marginTop: "10px",
              }}
            >
              <p>
                • Duties: Preparing food, creating menus, managing kitchen
                staff.
              </p>
              <p>• Skills: Cooking, creativity, time management.</p>
              <p>• Importance: Providing nutritious and enjoyable meals.</p>
            </Box>
          </Box>
          <Box
            sx={{
              backgroundColor: "#D9E8FF",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <p className="bold">4. Bank Teller</p>
            <Box
              sx={{
                marginLeft: "10px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                marginTop: "10px",
              }}
            >
              <p>
                • Duties: Handling transactions, assisting customers, managing
                accounts.
              </p>
              <p>• Skills: Numeracy, customer service, attention to detail.</p>
              <p>• Importance: Managing financial transactions and services.</p>
            </Box>

            <p className="bold" style={{ marginTop: "30px" }}>
              5. Librarian
            </p>

            <Box
              sx={{
                marginLeft: "10px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                marginTop: "10px",
              }}
            >
              <p>
                • Duties: Organizing books, helping patrons, managing library
                resources.
              </p>
              <p>
                • Skills: Organization, knowledge of literature, research
                skills.
              </p>
              <p>
                • Importance: Providing access to information and promoting
                literacy.
              </p>
            </Box>

            <p className="bold" style={{ marginTop: "30px" }}>
              6. Firefighter
            </p>

            <Box
              sx={{
                marginLeft: "10px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                marginTop: "10px",
              }}
            >
              <p>
                • Duties: Extinguishing fires, rescuing people, fire prevention
                education.
              </p>
              <p>• Skills: Physical fitness, bravery, teamwork.</p>
              <p>• Importance: Protecting the community from fire hazards.</p>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box className="pageFooter">
        <p className="numberPage">65</p>
      </Box>
    </Stack>
  );
}
