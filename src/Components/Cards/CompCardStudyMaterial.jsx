import {
  Button,
  Stack,
  Typography,
  styled,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import imagen1 from "../../assets/imgCardsStudyMaterial/imagen1.png";
import CompLinearProgress from "../Progress/CompLinearProgress";
import { Link } from "react-router-dom";

const CompCardStudyMaterial = ({
  title,
  progress,
  date,
  content = true,
  color,
  link,
}) => {
  const theme = useTheme();
  const lg = useMediaQuery(theme.breakpoints.up("lg"));
  const xl = useMediaQuery(theme.breakpoints.up("xl"));
  const sm = useMediaQuery(theme.breakpoints.up("sm"));
  const xs = useMediaQuery(theme.breakpoints.up("xs"));

  const StyledButton = styled(Button)(() => ({
    color: "#000",
    backgroundColor: "#2EA4FE",
    marginTop: "15px",
    "&:hover": {
      backgroundColor: "#4da3ff",
    },
  }));

  return (
    <Stack
      sx={{ width: "100%", borderRadius: "20px" }}
      boxShadow="0px 0px 5px 0px rgba(0,0,0,0.5)"
    >
      <Stack sx={{ position: "relative", width: "100%", height: "200px" }}>
        <img
          src={imagen1}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderTopLeftRadius: "20px",
            borderTopRightRadius: "20px",
          }}
        />
        <Typography
          variant="h4"
          component="div"
          sx={{
            position: "absolute",
            bottom: 0,
            left: sm ? "20%" : "30%",
            transform: "translate(-50%, -50%)",
            color: "#1F2633",
            textAlign: "center",
            width: "100%",
            fontWight: 700,
            fontSize: lg ? "30px" : "20px",
          }}
        >
          {title}
        </Typography>
      </Stack>

      {xs && !lg && (
        <Stack
          sx={{
            width: "100%",
            backgroundColor: "#ffffff",
            display: "flex",
            flexDirection: "row",
            alignItems: "start",
            justifyContent: "space-evenly",
            borderBottomLeftRadius: "20px",
            borderBottomRightRadius: "20px",
          }}
        >
          <Stack
            sx={{
              width: "100%",
              padding: "10px",
              paddingLeft: "20px",
              paddingRight: "20px",
              display: "flex",
              flexDirection: "cloumn",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            <Typography sx={{ color: "#A098AE", fontSize: "14px" }}>
              Progreso
            </Typography>
            <CompLinearProgress value={progress} color={color} />

            <Stack
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
                marginTop: "20px",
              }}
            >
              <Stack>
                <Typography
                  variant="p"
                  sx={{ color: "#303972", fontSize: "14px", fontWight: 700 }}
                >
                  Descripción
                </Typography>
                <Typography
                  variant="p"
                  sx={{
                    fontSize: "12px",
                    fontWight: 100,
                    marginTop: "4px",
                    color: "#A098AE",
                  }}
                >
                  Descripción material asignado
                </Typography>
              </Stack>

              <Stack
                sx={{
                  display: "flex",
                  alignItems: "end",
                  justifyContent: "start",
                }}
              >
                <Typography
                  variant="p"
                  sx={{
                    fontWight: 700,
                    color: "#A098AE",
                    fontSize: "14px",
                    textAlign: "end",
                  }}
                >
                  Fecha de asignación
                </Typography>
                <Typography
                  variant="p"
                  sx={{
                    fontSize: "12px",
                    fontWight: 100,
                    marginTop: "4px",
                    color: "#A098AE",
                  }}
                >
                  {date}
                </Typography>
              </Stack>
            </Stack>

            {content === true ? (
              <Link to={link} style={{ textDecoration: "none" }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWight: 700,
                    color: "#475367",
                    borderBottom: "1px solid #475367",
                    cursor: "pointer",
                    marginTop: "15px",
                    fontSize: xl ? "20px" : "15px",
                  }}
                >
                  VER CONTENIDO
                </Typography>
              </Link>
            ) : (
              <Stack sx={{display: "flex", alignItems: "start", width: "100%"}}>
              <StyledButton
                variant="contained"
                sx={{
                  color: "#000",
                  backgroundColor: "#2EA4FE",
                  marginTop: "15px",
                }}
              >
                IR AL LIBRO
              </StyledButton>
              </Stack>
            )}
          </Stack>
        </Stack>
      )}

      {lg && (
        <Stack
          sx={{
            width: "100%",
            backgroundColor: "#ffffff",
            display: "flex",
            flexDirection: "row",
            alignItems: "start",
            justifyContent: "space-evenly",
            paddingTop: "20px",
            paddingBottom: "20px",
            borderBottomLeftRadius: "20px",
            borderBottomRightRadius: "20px",
          }}
        >
          <Stack>
            <Typography
              variant="p"
              sx={{ color: "#303972", fontSize: "18px", fontWight: 700 }}
            >
              Descripción
            </Typography>
            <Typography
              variant="p"
              sx={{
                fontSize: "12px",
                fontWight: 100,
                marginTop: "8px",
                color: "#A098AE",
              }}
            >
              Descripción material asignado
            </Typography>
          </Stack>

          <Stack
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography variant="p" sx={{ fontWight: 700, color: "#A098AE" }}>
              Progreso
            </Typography>

            <Stack sx={{ marginTop: "20px" }}>
              <CompLinearProgress value={progress} color={color} />
            </Stack>
          </Stack>

          <Stack
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="p"
              sx={{ fontWight: 700, color: "#A098AE", fontSize: "14px" }}
            >
              Fecha de asignación
            </Typography>
            <Typography
              variant="p"
              sx={{
                fontSize: "13px",
                fontWight: 100,
                marginTop: "20px",
                color: "#A098AE",
              }}
            >
              {date}
            </Typography>
          </Stack>

          {content === true ? (
            <Link to={link} style={{ textDecoration: "none" }}>
              <Typography
                variant="h6"
                sx={{
                  fontWight: 700,
                  color: "#475367",
                  borderBottom: "1px solid #475367",
                  cursor: "pointer",
                  marginTop: "15px",
                  fontSize: xl ? "20px" : "15px",
                }}
              >
                VER CONTENIDO
              </Typography>
            </Link>
          ) : (
            <StyledButton
              variant="contained"
              sx={{
                color: "#000",
                backgroundColor: "#2EA4FE",
                marginTop: "15px",
              }}
            >
              IR AL LIBRO
            </StyledButton>
          )}
        </Stack>
      )}
    </Stack>
  );
};

export default CompCardStudyMaterial;
