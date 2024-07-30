import { Box, Typography } from "@mui/material"

export const BigTitle = (name, position, fontSize) => {
    return (

            <Box>
                <Typography
                    className="bigBookTitles"
                    sx={{
                        position: "absolute",
                        bottom: -60,
                        left: "50%",
                        width: "33rem",
                        textAlign: position === "center" ? "center" : (position === "left" ? "left" : "right"),
                        transform: "translateX(-50%)",
                        fontSize: fontSize ? fontSize : "2.2rem", 
                        padding: "0.5rem"
                      }}
                >
                    {name}
                </Typography>
            </Box>
    )
}



//   import { Box, Typography } from "@mui/material"
//   
//   export const BigTitleCopia = ({children, position, fontSize}) => { /* children reemplaza a name */
//       return (
//   
//               <Box>
//                   <Typography
//                       /* className="bigBookTitles" se eliminaria la clase */
//                       sx={{
//                           position: "absolute",
//                           bottom: -60,
//                           left: "50%",
//                           width: "33rem",
//                           textAlign: position === "center" ? "center" : (position === "left" ? "left" : "right"),
//                           transform: "translateX(-50%)",
//                           fontSize: fontSize ? fontSize : "2.2rem", /* sobrepone a font-size: 1.5rem; del css */
//                           padding: "0.5rem", /* sobrepone a padding: 10px del css; */
//                           fontStyle: "italic",
//                           backgroundColor: "#d9e8ff",
//                           borderRadius: 100,
//                           fontWeight: 700
//                         }}
//                   >
//                       {children} {/* aca estaba name */}
//                   </Typography>
//               </Box>
//       )
//   }
//   
//    implementacion         <BigTitleCopia> copia de bigTitle </BigTitleCopia>