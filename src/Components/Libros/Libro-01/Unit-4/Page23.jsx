import { Box, Stack, Typography } from "@mui/material";

export default function Page23() {
  return (
    <Stack
      sx={{
        width: "630px",
        height: "842px",
        border: "1px solid #CCC",
        position: "relative",
      }}
    >
      <Box sx={{ width: "90%", margin: "0 auto" }}>
        <Typography
          sx={{
            textTransform: "uppercase",
            margin: "30px 0",
            textAlign: "center",
            width: "90%",
            padding: "10px 0",
            borderRadius: "100px",
            backgroundColor: "#D9E8FF",
            color: "#164773",
            fontWeight: "700",
            fontSize: "1.1rem",
          }}
        >
          3.- Grammar Exercise: Present Simple Tense
        </Typography>
        <Box>
          <p
            style={{
              fontSize: ".8rem",
              fontWeight: "500",
              marginBottom: "50px",
            }}
          >
            The simple present tense is used to describe actions that are
            habitual or generally true. Here are the key points about the simple
            present tense:
          </p>
          <p
            style={{
              fontSize: ".8rem",
              fontWeight: "500",
              marginBottom: "20px",
            }}
          >
            <span style={{ fontWeight: "600" }}>
              1. Regular Actions or Habits:{" "}
            </span>
            It is used to describe actions that happen regularly or habits. For
            example, "I walk to school every day."
          </p>
          <p
            style={{
              fontSize: ".8rem",
              fontWeight: "500",
              marginBottom: "20px",
            }}
          >
            <span style={{ fontWeight: "600" }}> 2. General Truths: </span>
            It is also used for statements of general truth. For example, "The
            sun rises in the east." present tense:
          </p>
          <p
            style={{
              fontSize: ".8rem",
              fontWeight: "500",
              marginBottom: "20px",
            }}
          >
            <span style={{ fontWeight: "600" }}> 3. Fixed Arrangements: </span>
            Sometimes, it's used for fixed arrangements in the near future,
            especially in timetables. For example, "The train leaves at 6 PM."
            present tense:
          </p>
          <p style={{ fontSize: ".8rem", fontWeight: "500" }}>
            <span style={{ fontWeight: "600" }}>4. Non-Continuous Verbs: </span>
            The simple present is used with non-continuous verbs (such as
            'know', 'believe') to express feelings, desires, opinions, or states
            of being. For example, "I know the answer."
          </p>
        </Box>

        <table
          style={{
            borderCollapse: "collapse",
            width: "100%",
            fontSize: ".8rem",
            fontWeight: "500",
            marginTop: "30px",
          }}
        >
          <tr
            style={{
              backgroundColor: "#164773",
              color: "white",
              border: "1px solid #8988AA",
            }}
          >
            <th style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Verb Type
            </th>
            <th style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Base Formt
            </th>
            <th style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Third person singular (he, she, it)
            </th>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              For most verbs
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Use the base form of the verb.
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              E.g., “I walk,” “They play.”
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              For verbs ending in -s, -sh, -ch, -x, -z
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Add -es in the third person singular
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              E.g., “He watches,” “She fixes.”
            </td>
          </tr>

          <tr style={{ border: "1px solid #8988AA" }}>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              For verbs ending in a consonant + y
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              Change the y to i and add -es for the third person singular
            </td>
            <td style={{ border: "1px solid #8988AA", padding: "10px" }}>
              E.g., “It flies”
            </td>
          </tr>
        </table>

        <Box sx={{ marginTop: "50px", position: "relative" }}>
          <svg
            style={{ position: "absolute", top: "-45", right: "-25" }}
            width="86"
            height="85"
            viewBox="0 0 86 85"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M48.7486 4.95874C47.2971 6.27815 45.4171 15.7778 46.2086 17.8227C47.0334 19.9341 49.1115 18.7795 50.1669 15.6789C53.1355 7.06973 52.4099 1.66035 48.7486 4.95874ZM22.2293 6.2453C21.1737 7.30095 24.835 18.9441 26.6822 20.2967C29.9806 22.7374 31.2997 19.9009 29.2218 14.7553C25.9563 6.57476 24.1423 4.33205 22.2293 6.2453ZM71.4748 16.5359C69.5287 17.3938 62.4042 25.7386 62.4042 27.1569C62.4042 28.9381 64.548 28.2785 67.0219 25.7386C74.1465 18.416 76.0266 14.5569 71.4748 16.5359ZM14.8407 31.9073C15.3353 31.9073 19.0295 31.3138 17.1826 29.9944C14.3789 28.0151 3.88962 22.2099 2.70226 23.2324C1.08624 24.6179 12.8286 31.9073 14.8407 31.9073ZM59.7325 35.4697C58.3139 29.1696 48.4517 23.0347 41.624 24.2221C24.1423 27.2567 17.1166 46.1567 29.3867 57.1075C30.3103 57.9322 30.2772 58.9876 29.2547 59.8783C27.6058 61.3295 28.0673 64.4961 30.3103 66.904C30.5081 67.1349 30.607 67.4315 30.607 67.7285C30.607 68.0254 30.4424 68.2891 30.1783 68.4872C26.8799 70.9611 29.5516 74.5232 30.376 75.2488C31.1351 75.9415 34.0045 75.9747 37.3689 76.2056L37.8307 77.2609C39.1501 80.3944 44.5926 82.2088 46.4395 80.1306C47.7261 78.6792 48.8806 76.9312 48.8806 76.4365C48.8806 75.9747 49.2764 75.9087 51.3542 75.9087C56.0712 75.9087 58.0173 72.3134 55.1144 69.015C54.1579 67.9265 54.5541 66.6071 55.2136 66.6071C58.0833 66.6071 58.215 63.7045 55.6754 60.7359C54.422 59.2516 54.5541 58.8227 57.0608 56.1839C62.3713 50.5765 63.3938 39.7577 58.5451 40.6482C53.8942 41.5058 59.9634 43.221 51.6183 56.2499L50.4966 57.9979C50.2329 58.394 49.8039 58.6249 49.3421 58.5918L48.4188 58.5258C46.3078 58.394 46.0769 57.6353 47.5612 55.4911C48.1219 54.6996 48.5837 53.9411 48.5837 53.8091C48.5837 53.7102 49.0123 53.0504 49.5733 52.3908C50.5958 51.1043 51.6843 48.4986 51.3874 48.004C50.6947 46.8823 48.2868 47.9708 48.2868 49.4222C48.2868 49.9498 47.891 50.7745 47.3303 51.4012C45.4831 53.545 45.4174 54.4358 44.8564 57.7342C44.8296 57.9589 44.6525 58.1362 44.4277 58.1631C42.2507 58.4929 41.921 58.5589 41.558 58.5918C40.6676 58.6578 40.6676 58.2949 40.5355 56.8766C40.4035 55.3923 38.5566 52.1268 37.2372 51.0383C36.9402 50.8074 36.7093 50.2799 36.7093 49.884C36.6762 47.641 34.3014 47.3441 34.1365 49.5871C34.0377 50.8405 34.2026 51.1703 35.8517 53.1164C39.2821 57.1406 39.5791 58.5918 37.0391 58.5918C35.8186 58.5918 35.3899 58.4597 35.3899 58.13C35.3899 57.8662 34.9281 57.3384 34.4003 56.9426C28.8921 53.0175 25.5277 40.3513 28.3971 34.4473C33.4438 24.1889 49.2104 23.9912 53.6301 32.732C55.6754 36.888 60.5241 39.0322 59.7325 35.4697ZM41.3931 39.7906C40.7664 40.1864 40.2386 40.3184 40.1397 40.1207C39.7768 39.5597 38.1276 39.7906 37.204 40.5165C34.7632 42.4294 33.6747 45.332 35.093 46.0907C35.8517 46.4865 36.5113 46.0247 36.8082 45.2991C37.204 44.3427 37.204 43.8477 37.5338 42.6603C37.6658 42.1985 38.9192 41.11 39.1173 42.7263C39.1829 43.4191 39.1501 44.5404 39.1501 45.761C39.1501 47.8059 39.1833 49.0593 39.3482 49.818C39.4799 50.4776 40.1066 50.9394 40.7993 50.8734C41.492 50.8074 41.9866 50.2138 41.9866 49.5211L41.9206 46.9812C41.8549 43.0561 41.558 41.176 42.9434 41.11C43.3061 41.11 43.669 41.1432 43.735 45.827C43.801 49.3562 43.9328 50.6756 45.2853 50.6756C46.3407 50.6756 46.6376 49.818 46.6376 46.8163C46.6376 45.464 46.5056 43.4191 46.5716 42.3634C46.6376 41.3409 47.3303 41.044 47.9241 41.242C48.7814 41.5718 48.9795 43.2542 48.5837 44.1446C48.089 45.2331 48.32 46.1567 49.9031 45.893C51.2885 45.6621 51.6843 45.1011 51.1237 44.2106C50.8927 43.8477 50.5958 43.0893 50.4638 42.5614C49.9031 40.2195 48.0559 39.1971 46.1098 40.1535C45.2853 40.5493 45.1204 40.5493 44.6915 40.0215C43.801 39.1971 42.5805 39.065 41.3931 39.7906ZM70.6833 46.0907C66.5933 47.0472 68.4731 48.3998 73.9156 48.3998C76.1915 48.3998 79.2592 48.4986 80.7104 48.5975C83.5473 48.8284 85.5591 48.0368 84.6354 47.0803C83.679 46.1236 73.619 45.398 70.6833 46.0907ZM12.7625 49.6531C5.34106 50.7417 -0.959052 53.545 2.57053 54.2377C6.19867 54.9305 16.0612 51.3684 15.0384 49.752C14.8735 49.3891 14.5438 49.3891 12.7625 49.6531ZM51.5523 66.2442C50.6618 67.6956 50.6615 67.6956 51.8492 68.9158C53.3335 70.4661 53.2015 71.3569 51.4534 71.6535C43.735 72.9069 37.0063 73.0721 34.2026 72.2802C32.1244 71.7195 32.5202 69.9055 33.8396 69.3448C34.3674 69.1139 34.6972 67.4976 33.5098 66.772C31.9595 65.8484 32.3225 64.3641 34.8621 64.0343C37.2372 63.7045 42.1519 63.7045 51.6183 63.6053C52.2122 63.6053 52.6076 64.2321 52.377 64.7599C52.179 65.1557 51.9152 65.6175 51.5523 66.2442ZM46.9013 76.2716C45.9777 78.0525 44.4606 78.6792 43.2732 78.6463C40.7664 78.5803 40.1397 76.6674 40.6676 76.3705C40.7004 76.3373 47.0005 76.0735 46.9013 76.2716Z"
              fill="#FF9C28"
            />
          </svg>

          <Typography
            sx={{
              fontSize: ".8rem",
              backgroundColor: "#E7E7FF",
              borderRadius: "20px",
              padding: "30px 20px",
            }}
          >
            Remember, the simple present tense is not used to describe actions
            that are happening right now. For actions taking place at the moment
            of speaking, the present continuous tense is used.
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
        <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>35</Typography>
      </Box>
    </Stack>
  );
}
