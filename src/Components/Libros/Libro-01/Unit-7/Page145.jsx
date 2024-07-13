import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import imagen1 from "../../../../assets/imgBookPages/page145_1.png";
import imagen2 from "../../../../assets/imgBookPages/page145_2.png";
import imagen3 from "../../../../assets/imgBookPages/page145_3.png";

const Page145 = () => {
  return (
    <Stack
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}
    >
      <Box
        sx={{
          width: "558px",
          height: "100%",
          margin: "auto",
          paddingTop: "38px",
        }}
      >
        <Typography
          sx={{
            width: "210px",
            marginX: "auto",
            fontSize: "20px",
            fontWeight: 700,
            lineHeight: "24.38px",
            height: "48px",
            color: "#164773",
            textAlign: "center",
          }}
        >
          REAL-LIFE ENGLISH Going Shopping
        </Typography>
        <Box
          sx={{
            width: "204px",
            height: "41px",
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "18px",
          }}
        >
          <Typography
            sx={{
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: "24.38px",
              color: "#164773",
            }}
          >
            1.- Vocabulary
          </Typography>
        </Box>

        <Box
          sx={{
            width: "100%",
            height: "345px",
            bgcolor: "#FFEAB5",
            marginTop: "43px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            zIndex: 50,
          }}
        >
          <img
            style={{
              position: "absolute",
              top: "-65px",
              left: "-35px",
              mixBlendMode: "multiply",
            }}
            src={imagen2}
            alt=""
          />
          <img
            style={{
              position: "absolute",
              top: "-65px",
              right: "-35px",
              mixBlendMode: "multiply",
            }}
            src={imagen3}
            alt=""
          />
          <Box
            sx={{
              width: "517px",
              height: "309px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>1. Cashier:</b> The person who
              rings up purchases and takes payment.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>2. Receipt:</b> A paper or
              electronic document that proves a purchase.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>3. Sale:</b> A period during which
              goods are sold at reduced prices.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>4. Discount:</b> A reduction in the
              price of an item.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>5. Refund:</b> Money returned to a
              customer for various reasons, such as returning an item.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>6. Exchange:</b> Swapping one item
              for another, usually in the context of returning a purchased item.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>7. Fitting room/Changing room:</b>{" "}
              A room where you can try on clothes before buying.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>8. Checkout:</b> The place or
              process where you pay for your items.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>9. Trolley/Cart:</b> A large
              container on wheels used to hold and transport items while
              shopping.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>10. Basket:</b> A container,
              typically made of plastic or wire, that can be carried and is used
              for holding shopping items.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>11. Aisle:</b> A passage between
              rows of shelves in a supermarket or other building.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>12. Price tag:</b> A label on an
              item showing its price.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>13. Cash:</b> Money in the form of
              coins and banknotes.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              <b style={{ fontWeight: 700 }}>14. Credit card/Debit card:</b> A
              plastic card issued by a bank for making payments.
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            width: "558px",
            height: "340px",
            position: "absolute",
            top: "197px",
            left: "41px",
            bgcolor: "#FFE39B",
            zIndex: 20,
          }}
        ></Box>

        <Box
          sx={{
            width: "212px",
            height: "41px",
            borderRadius: "20px",
            bgcolor: "#D9E8FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "23px",
          }}
        >
          <Typography
            sx={{
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: "24.38px",
              color: "#164773",
            }}
          >
            2.-Expressions{" "}
          </Typography>
        </Box>
        <Box
          sx={{
            width: "284px",
            height: "194px",
            borderRadius: "10px",
            bgcolor: "#D9E8FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "15px",
          }}
        >
          <Box
            sx={{
              height: "177px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              • Can I help you find something?
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              • How much is this?
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              • Do you have this in another size/color?
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              • I'm just looking, thanks.
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              • Where is the checkout?
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              • Can I pay by credit card?
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              • Could I get a receipt, please?
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              • Is this on sale?
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontWeight: 400, lineHeight: "14.63px" }}
            >
              • Can I return this if it doesn't fit?
            </Typography>
          </Box>
        </Box>
      </Box>
      <img
        style={{ position: "absolute", bottom: 0, right: 0 }}
        src={imagen1}
        alt=""
      />
      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          position: "absolute",
          bottom: "9px",
          height: "15px",
        }}
      >
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>80</Typography>
      </Box>
    </Stack>
  );
};

export default Page145;
