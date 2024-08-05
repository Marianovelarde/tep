
import { Box, Typography } from "@mui/material"
import { useEffect, useRef, useState } from "react"


export const IndexTitle = ({ children, width }) => {
    const typographyRef = useRef(null);
    const [widthText, setWidth] = useState(0);

    useEffect(() => {
        if (typographyRef.current) {
            setWidth(typographyRef.current.offsetWidth);
        }
    }, [children]);

    return (
        <Box>
            <Box sx={{
                width: width ? width : widthText,
                position: "relative",
                zIndex: -1,
                borderTop: "solid #CBCBD9 1rem",
                borderRight: "solid transparent 2rem",
                borderBottom: "solid #CBCBD9 1rem",
                borderLeft: "solid #CBCBD9 1rem",
                paddingLeft: ".5rem",
                paddingRight: ".5rem",
            }}
            >


            </Box>
            <Typography
                ref={typographyRef}
                sx={{
                    display: "inline-block",
                    position: "relative",
                    zIndex: 1,
                    marginLeft: '1rem',
                    marginRight: '1rem',
                    bottom: '1.8rem',
                    color: "#164773" ,
                    fontWeight: 700,
                    alignItems: 'center',
                    justifyContent: 'center',

                }}>
                {children}
            </Typography>
        </Box>
    )
}