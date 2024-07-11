import { Box, Stack, Typography } from "@mui/material";
import imagen1 from "../../../../assets/imgBookPages/page109_1.png";

export default function Page110() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: "1px solid #CCC",
        position: "relative",
        fontSize: ".8rem",
      }}
    >
      <Box className="bookContainer">
        <h3 className="blueTitleWBG">
          16.- Grammar Exercise: Present Continuous
        </h3>

        <Box
          sx={{ display: "grid", gridTemplateColumns: "4fr 3fr", gap: "10px" }}
        >
          <Box
            sx={{
              backgroundColor: "#D9E8FF",
              borderRadius: "20px",
              padding: "20px",
            }}
          >
            <p>
              The Present Continuous Tense is used to talk about actions
              happening at the moment of speaking or around the current time.
              It's formed with the verb "to be" (am/is/are) + the '-ing' form of
              the main verb.
            </p>
            <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <p style={{ fontWeight: "bold" }}>Structure:</p>
              <p>
                <span style={{ fontWeight: "bold" }}>• Affirmative: </span>
                Subject + am/is/are + verb-ing{" "}
              </p>
              <p>
                <span style={{ fontWeight: "bold" }}>• Negative: </span>Subject
                + am/is/are + not + verb-ing{" "}
              </p>
              <p>
                <span style={{ fontWeight: "bold" }}>• Question: </span>
                Am/Is/Are + subject + verb-ing?
              </p>
            </Box>
          </Box>
          <Box
            sx={{
              backgroundColor: "#D9E8FF",
              borderRadius: "20px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <p style={{ fontWeight: "bold" }}>
              Examples with Basic Vocabulary:
            </p>
            <p style={{ fontWeight: "bold" }}>Usage:</p>
            <p>
              <span style={{ fontWeight: "bold" }}>
                1. Actions happening now:
                <br />
              </span>
              • "She is typing an email."
            </p>
            <p>
              <span style={{ fontWeight: "bold" }}>
                2. Temporary actions:
                <br />
              </span>
              • "I am staying with a friend for a week."
            </p>
            <p>
              <span style={{ fontWeight: "bold" }}>
                3. Future plans (informal):
                <br />
              </span>
              • "We are meeting at 3 PM tomorrow."
            </p>
          </Box>
        </Box>

        <Box
          sx={{
            marginTop: "20px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "10px",
          }}
        >
          <Box
            sx={{
              backgroundColor: "#D9E8FF",
              padding: "30px 10px",
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              borderRadius: "20px",
              position: "relative",
            }}
          >
            <svg
              style={{ position: "absolute", right: "0", top: "-7px" }}
              width="52"
              height="51"
              viewBox="0 0 52 51"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M42.0026 9.10352C39.7231 10.6587 38.5939 11.5748 35.7819 14.1525C33.3745 16.3468 33.4172 16.3255 32.7355 15.6225C31.3295 14.1099 26.1739 12.7465 24.704 13.5347C24.0009 13.8969 24.0862 14.6212 24.8318 14.6212C26.8556 14.6425 28.7304 15.5799 30.3282 16.922C31.7555 18.1363 31.7555 18.0724 29.7317 20.0749C27.5587 22.2052 24.4697 25.7203 22.744 27.9998L21.4232 29.7468L20.3154 28.1064C17.695 24.1865 14.8617 22.2479 13.1148 23.1639C12.4757 23.5048 12.5822 23.7179 14.4995 25.7418C16.1825 27.51 17.9294 30.0237 19.165 32.4736C20.1663 34.455 22.6375 34.455 24.3205 31.6003C25.5349 29.5337 28.6664 25.5927 31.2442 22.9083L33.5451 20.501L34.0989 21.7366C39.0414 32.7933 26.9834 45.5967 16.8429 40.0578C6.48934 34.3911 8.83273 16.219 20.1238 14.5999C22.3393 14.2803 22.3818 13.5347 20.1875 13.2577C14.5208 12.4908 7.27758 19.2014 6.51064 25.8909C5.06199 38.6518 17.6525 46.9602 29.966 41.3999C37.4436 38.0339 40.9373 25.9334 36.3144 19.5423C35.9737 19.0737 35.6967 18.6263 35.6967 18.5197C35.6967 18.0724 39.51 14.6638 43.5577 11.5534C48.1167 8.03834 45.752 6.54707 42.0026 9.10352Z"
                fill="#00C938"
              />
            </svg>

            <p style={{ fontWeight: "bold" }}>1. Affirmative:</p>
            <ul style={{ listStyle: "none" }}>
              <li>• I am walking.</li>
              <li>• You are eating.</li>
              <li>• He is reading.</li>
              <li>• She is drinking.</li>
              <li>• It is raining.</li>
              <li>• We are studying.</li>
              <li>• They are playing.</li>
            </ul>
          </Box>

          <Box
            sx={{
              backgroundColor: "#FED8D8",
              padding: "30px 10px",
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              borderRadius: "20px",
              position: "relative",
            }}
          >
            <svg
              style={{ position: "absolute", right: "3px", top: "0px" }}
              width="47"
              height="46"
              viewBox="0 0 47 46"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M36.257 7.16013C35.801 7.4337 34.7752 8.414 34.0001 9.3259C32.9742 10.5114 32.4727 10.9445 32.1991 10.8306C25.451 8.00366 18.133 9.4171 14.1207 12.016L13.5051 12.4264L11.9093 10.8306C9.76631 8.71039 4.79641 7.82127 9.4699 12.6999L11.3165 14.6149C11.1569 15.1621 4.11252 25.2386 11.1114 33.8104L12.1601 35.1099L11.1114 36.5918C9.10518 39.4642 11.3621 40.3761 13.9382 37.7088L14.6906 36.9337L15.7392 37.4808C24.1287 41.744 33.5898 36.6146 33.6126 36.5918L34.5245 37.5948C36.0747 39.3274 37.6933 39.8974 39.0383 39.1679C40.7026 38.2788 36.8954 35.7027 36.5534 35.3607L35.5504 34.3804L35.9607 33.7649C41.0901 25.9225 41.1813 17.7382 36.143 13.2471L35.3224 12.5176C35.7783 11.9248 36.2798 11.2409 37.8756 9.43988C39.973 7.06894 38.9243 5.51871 36.257 7.16013ZM30.6489 13.1103C30.5805 13.2471 23.4448 21.477 23.2852 21.4542C23.0572 21.4314 16.1496 15.1849 15.8988 14.7745C15.6709 14.387 16.1724 13.817 17.0387 13.2243C23.9008 8.66479 31.1276 12.3352 30.6489 13.1103ZM33.9772 15.504C36.4622 19.0149 36.7129 25.1246 34.5472 29.3877C33.2021 32.0094 33.3618 31.9638 31.6748 30.1856C30.8769 29.3421 25.4966 23.7795 25.4966 23.7795C25.4966 23.7795 30.8768 17.5786 31.6975 16.6211C33.4301 14.6149 33.3617 14.6377 33.9772 15.504ZM16.8564 19.7216C19.9341 22.4573 20.5039 23.1184 21.2563 23.8935L17.7683 28.1339C13.7103 33.0581 14.1434 32.7846 13.2771 30.9835C11.4989 27.3131 11.4989 22.6624 13.3 18.4449C13.9155 17.0315 13.7559 16.9859 16.8564 19.7216ZM31.3328 34.4716C31.31 34.4716 23.7868 40.6725 17.0159 35.2695L16.3548 34.7451L23.6272 26.1961C29.2126 32.1234 29.2354 32.169 31.3328 34.4716Z"
                fill="#FF462D"
              />
            </svg>

            <p style={{ fontWeight: "bold" }}>2. Negative:</p>
            <ul style={{ listStyle: "none" }}>
              <li>• I am not sleeping.</li>
              <li>• You are not cooking.</li>
              <li>• He is not watching.</li>
              <li>• She is not dancing.</li>
              <li>• It is not snowing.</li>
              <li>• We are not running.</li>
              <li>• They are not laughing.</li>
            </ul>
          </Box>

          <Box
            sx={{
              backgroundColor: "#D9E8FF",
              padding: "30px 10px",
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              borderRadius: "20px",
              position: "relative",
            }}
          >
            <svg
              style={{ position: "absolute", right: "3px", top: "0px" }}
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M20.0871 5.05272C14.7673 6.13383 9.9039 9.93849 9.84614 17.0829C9.81563 22.4112 9.85687 22.4477 14.8882 21.1108C19.1319 19.9774 18.9126 20.2248 18.716 16.9588C18.5487 14.1788 19.2316 12.5574 21.2851 11.3411C25.8457 8.66683 29.6075 14.7619 29.7269 16.7448C29.8579 18.9222 28.3716 20.1627 23.558 21.8767C19.6236 23.2842 18.44 25.0139 18.5336 29.164C18.5684 30.3912 18.491 31.3713 18.3642 31.535C17.806 32.31 19.9465 32.8642 22.1704 32.5351C28.8412 31.5288 28.7475 31.593 28.2259 29.0879C27.8979 27.5274 28.0393 27.2847 29.6042 26.7027C33.3832 25.3046 35.4466 22.9562 36.379 18.9979C38.8274 8.783 31.7309 2.71302 20.0871 5.05272ZM26.4367 5.84122C30.8493 6.2195 35.2724 11.6309 34.7797 16.0895C34.3255 20.2142 32.2602 22.8554 27.9468 24.7733C25.8562 25.6992 25.2367 26.7509 25.3601 29.1238L25.4396 30.4459C23.082 30.8218 22.9263 30.8312 21.3851 31.1581C21.3122 25.4068 20.8883 24.8469 27.8343 21.9315C32.1926 20.1083 32.9411 16.3368 29.7847 12.1953C24.7219 5.55419 13.0422 10.8617 15.7882 18.5593C15.9077 18.9228 15.9859 19.2499 15.9494 19.2911C15.8945 19.3528 13.4012 20.0687 13.2068 20.0804C13.1873 20.0815 12.9073 17.6986 12.7416 16.8891C11.2888 9.93317 18.476 5.18871 26.4367 5.84122ZM20.7681 34.8438C17.3647 36.6485 17.486 40.9335 20.9618 41.9535C27.894 43.9947 33.795 39.6009 29.7019 35.4572C28.4949 34.2032 22.696 33.8108 20.7681 34.8438ZM25.8151 35.7107C27.3842 35.8503 28.82 37.0126 28.8902 38.179C29.0201 40.3369 23.7967 41.7245 21.7851 40.0701C20.7992 39.2514 20.2437 35.207 25.8151 35.7107Z"
                fill="#FF7A00"
              />
            </svg>

            <p style={{ fontWeight: "bold" }}>3. Questions:</p>
            <ul style={{ listStyle: "none" }}>
              <li>• Am I talking?</li>
              <li>• Are you listening?</li>
              <li>• Is he writing?</li>
              <li>• Is she singing?</li>
              <li>• Is it shining?</li>
              <li>• Are we drawing?</li>
              <li>• Are they swimming?</li>
            </ul>
          </Box>
        </Box>

        <Box
          sx={{
            backgroundColor: "#D9E8FF",
            borderRadius: "20px",
            padding: "20px",
            marginTop: "20px",
            boxShadow: "12px 10px 0px #4F8AE3",
            position: "relative",
          }}
        >
          <svg
            style={{ position: "absolute", top: "0px", left: "220px" }}
            width="39"
            height="38"
            viewBox="0 0 39 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M20.1485 31.0161C21.8206 29.0653 20.9892 25.9257 19.0577 24.96C15.3612 23.1117 10.9047 22.9518 7.25137 21.029C6.51574 20.6419 5.63818 20.008 5.34039 19.1996C4.9652 18.1813 5.52068 16.1977 6.73373 16.0965C6.73373 16.0917 6.4449 15.7188 6.38404 15.3375C6.30929 14.7948 6.35297 14.2155 6.57455 13.7121C7.02528 12.6876 9.20776 11.5167 10.2061 12.5151C10.2089 12.5179 10.229 12.147 10.2312 12.124C10.2583 11.854 10.3507 11.5838 10.4557 11.3351C10.773 10.5834 11.2684 9.8839 11.9111 9.37648C13.2387 8.32845 16.181 7.91901 17.107 9.77092C17.107 9.77092 17.4451 8.93456 17.7448 8.62876C18.3356 8.02589 19.1226 7.55365 19.921 7.28215C22.0918 6.54412 24.6014 7.55883 24.906 9.99568C24.906 9.99568 25.2522 9.80171 25.283 9.78485C25.5288 9.65023 25.7805 9.52106 26.0379 9.41073C26.7726 9.09582 27.6794 8.86309 28.4659 9.11148C30.561 9.77317 31.7192 12.0843 30.6354 14.0354C30.6354 14.0354 31.187 14.1231 31.4536 14.2036C31.9781 14.362 32.4119 14.6567 32.7797 15.0606C33.7319 16.1055 33.9304 17.8264 32.7253 18.7534C32.7253 18.7534 32.9586 18.8409 33.238 19.0924C33.5851 19.4048 33.8761 19.7977 34.045 20.2355C34.5558 21.56 33.8733 22.266 33.0555 23.0838C33.0366 23.0742 33.1994 23.2093 33.2286 23.2352C33.3672 23.3577 33.4961 23.507 33.5888 23.6674C33.8515 24.122 33.7972 24.722 33.6609 25.2092C33.2783 26.5755 31.939 27.589 30.5197 27.1159C30.4566 27.3537 30.1283 27.8676 29.7323 28.124C28.7917 28.7326 27.2572 28.7289 26.3702 28.0519C25.8991 27.6924 25.6387 27.1542 25.1886 26.7791C25.3335 26.911 25.2639 27.7819 25.2412 27.9207C25.0842 28.8807 24.3804 30.2955 23.5697 30.9034L20.1485 31.0161Z"
              fill="#FFB6B6"
              stroke="black"
              stroke-miterlimit="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M10.6436 17.054C10.6463 17.0567 10.6527 17.0582 10.6558 17.0593C10.637 17.2799 10.6891 16.2236 10.7144 16.0842C10.8505 15.3364 11.1582 14.7584 11.8791 14.4024C13.4352 13.6338 15.3574 14.1358 15.513 16.0086C15.5143 16.0234 15.4838 15.6139 15.4889 15.5531C15.5113 15.295 15.5473 15.0367 15.6298 14.7897C15.9217 13.9153 16.5335 13.2826 17.3767 12.8766C19.3202 11.9411 21.379 12.8188 21.3727 15.0002"
              stroke="black"
              stroke-width="0.791667"
              stroke-miterlimit="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M24.1795 16.1522C24.0259 16.1502 24.4054 15.9395 24.5438 15.8736C24.8044 15.7495 25.0799 15.6648 25.3667 15.6233C26.2214 15.4999 27.0801 15.7207 27.764 16.2387C29.2732 17.382 28.7845 19.0741 27.2045 19.8026C27.1713 19.8179 27.4677 19.6989 27.5007 19.6946C27.7616 19.6617 28.0429 19.6823 28.2984 19.7418C29.0429 19.9152 29.7206 20.4554 30.1313 21.0823C31.1141 22.5825 29.9524 24.0417 28.3508 24.22"
              stroke="black"
              stroke-width="0.791667"
              stroke-miterlimit="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>

          <h3 style={{ marginTop: "0px" }}>Total Tips: keep in mind</h3>
          <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <p>
              • Remember to use the correct form of "to be" (am/is/are)
              depending on the subject.
            </p>
            <p>• Add '-ing' to the main verb (e.g., play -> playing).</p>
            <p>
              • For verbs ending in 'e', remove the 'e' before adding '-ing'
              (e.g., make -> making).{" "}
            </p>
            <p>
              • For one-syllable verbs ending in a consonant-vowel-consonant
              pattern, double the last consonant and then add '-ing' (e.g., run
              -> running).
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>46</Typography>
      </Box>
    </Stack>
  );
}
